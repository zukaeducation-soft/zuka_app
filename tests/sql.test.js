// Permisos de la base (supabase/tests/*.sql, pgTAP) dentro de la suite de Node. Necesitan PostgreSQL en WebAssembly:
//   npm i --prefix <carpeta> @electric-sql/pglite@0.3.14
// y la variable ZUKA_PGLITE=<carpeta>. Sin ella la prueba se salta (no falla) y dice cómo correrla.
const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const fs = require('fs');
const { spawnSync } = require('child_process');

const dir = process.env.ZUKA_PGLITE;
const listo = dir && fs.existsSync(path.join(dir, 'node_modules/@electric-sql/pglite'));

test('base de datos: las migraciones aplican en limpio y pasan todas las pruebas de permisos (pgTAP)',
  { skip: listo ? false : 'falta ZUKA_PGLITE (ver tools/sql-pruebas.mjs)', timeout: 600000 }, () => {
    const r = spawnSync(process.execPath, [path.join(__dirname, '../tools/sql-pruebas.mjs'), dir], { encoding: 'utf8', timeout: 600000 });
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /pgTAP: \d+ pruebas, (\d+) pasan, 0 fallan/);
  });
