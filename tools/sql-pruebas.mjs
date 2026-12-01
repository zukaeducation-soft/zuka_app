// Corre las pruebas de permisos de la base (supabase/tests/*.sql, pgTAP) en PostgreSQL dentro de Node (pglite), sin tocar
// la base real: aplica todas las migraciones de supabase/migrations sobre una base vacía con lo mínimo de Supabase
// (roles anon/authenticated/service_role, auth.users, auth.uid(), storage) y luego cada archivo de pruebas.
//
// Uso (una vez): npm i --prefix <carpeta> @electric-sql/pglite@0.3.14
//         luego: node tools/sql-pruebas.mjs <carpeta> [archivo.test.sql …]
// Sale con código 1 si alguna prueba falla o una migración no aplica. QA de lanzamiento 2026-12-01.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const [dir, ...pedidos] = process.argv.slice(2);
if (!dir) { console.error('Uso: node tools/sql-pruebas.mjs <carpeta con @electric-sql/pglite> [archivo.test.sql …]'); process.exit(2); }
const mod = p => import(pathToFileURL(path.join(path.resolve(dir), 'node_modules/@electric-sql/pglite/dist', p)).href);
const { PGlite } = await mod('index.js');
const { pgtap } = await mod('pgtap/index.js');

// Lo que Supabase ya trae y las migraciones dan por hecho.
const SUPABASE = `
do $$ begin
  create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
exception when duplicate_object then null; end $$;
grant usage on schema public to anon, authenticated, service_role;
create schema if not exists extensions;
create or replace function extensions.gen_random_bytes(n integer) returns bytea language sql volatile as $f$
  select decode(string_agg(lpad(to_hex((random() * 255)::int), 2, '0'), ''), 'hex') from generate_series(1, n) $f$;
grant usage on schema extensions to anon, authenticated, service_role;
grant execute on all functions in schema extensions to anon, authenticated, service_role;
create schema auth;
create table auth.users (id uuid primary key default gen_random_uuid(), instance_id uuid, aud text, role text, email text, encrypted_password text, email_confirmed_at timestamptz, phone text, confirmation_token text, recovery_token text, email_change text, email_change_token_new text,
  raw_user_meta_data jsonb default '{}', raw_app_meta_data jsonb default '{}', created_at timestamptz default now(),
  updated_at timestamptz default now(), last_sign_in_at timestamptz, banned_until timestamptz, deleted_at timestamptz, is_anonymous boolean default false);
create table auth.sessions (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users (id) on delete cascade,
  created_at timestamptz default now(), updated_at timestamptz default now(), user_agent text, ip inet, refreshed_at timestamp, not_after timestamptz);
create function auth.uid() returns uuid language sql stable as $f$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $f$;
create function auth.role() returns text language sql stable as $f$ select current_setting('request.jwt.claim.role', true) $f$;
create function auth.jwt() returns jsonb language sql stable as $f$ select coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb,
  jsonb_build_object('sub', current_setting('request.jwt.claim.sub', true))) $f$;
grant usage on schema auth to anon, authenticated, service_role;
grant execute on all functions in schema auth to anon, authenticated, service_role;
create schema storage;
create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text, owner uuid);
alter table storage.objects enable row level security;
create function storage.foldername(name text) returns text[] language sql immutable as $f$ select string_to_array(name, '/') $f$;
grant usage on schema storage to anon, authenticated, service_role;
`;

const db = await PGlite.create({ extensions: { pgtap } });
await db.exec(SUPABASE);
await db.exec('create extension if not exists pgtap;');

let fallos = 0;
for (const f of fs.readdirSync(path.join(ROOT, 'supabase/migrations')).filter(x => x.endsWith('.sql')).sort()) {
  try { await db.exec(fs.readFileSync(path.join(ROOT, 'supabase/migrations', f), 'utf8')); }
  catch (e) { console.log(`✖ migración ${f}: ${e.message}`); fallos++; }
}
if (fallos) { console.log(`\n${fallos} migraciones no aplican: no se corren las pruebas.`); process.exit(1); }
console.log('✔ las migraciones aplican sobre una base vacía');

const archivos = pedidos.length ? pedidos : fs.readdirSync(path.join(ROOT, 'supabase/tests')).filter(x => x.endsWith('.test.sql')).map(x => path.join(ROOT, 'supabase/tests', x));
let total = 0, malas = 0;
for (const a of archivos) {
  // Cada archivo corre dentro de su propia transacción (begin … rollback): no se ensucian entre sí.
  const res = await db.exec(fs.readFileSync(a, 'utf8')).catch(e => { console.log(`✖ ${path.basename(a)}: ${e.message}`); malas++; return []; });
  const lineas = res.flatMap(r => r.rows || []).flatMap(row => Object.values(row)).filter(v => typeof v === 'string' && /^(not )?ok \d+|^# /.test(v));
  const ok = lineas.filter(l => /^ok /.test(l)).length, no = lineas.filter(l => /^not ok /.test(l));
  const plan = lineas.find(l => /^# Looks like you planned/.test(l));   // corrió menos (o más) de lo planeado: también falla
  total += ok + no.length; malas += no.length + (plan ? 1 : 0);
  console.log(`${no.length || plan ? '✖' : '✔'} ${path.basename(a)}: ${ok} de ${ok + no.length}`);
  no.forEach(l => console.log(`   ${l}`));
  lineas.filter(l => /^# /.test(l) && /Looks like|failed|planned/.test(l)).forEach(l => console.log(`   ${l}`));
  try { await db.exec('rollback'); } catch (e) { /* ya cerrada */ }
}
console.log(`\npgTAP: ${total} pruebas, ${total - malas} pasan, ${malas} fallan`);
process.exit(malas || !total ? 1 : 0);
