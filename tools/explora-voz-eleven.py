# Voz de una explicación Explora con ElevenLabs: modelo «eleven_v4_turbo» (el más barato, medio crédito por letra) y la voz
# colombiana «Nilton» (narrador grave), elegidas el 2026-12-05. Hace lo mismo que tools/explora-voz-openai.py, una frase por
# petición, y le pasa a cada frase la anterior y la siguiente para que la entonación encadene.
# Uso (desde la raíz del repositorio, con el Python de video/.venv-audio):
#   node tools/explora-frases.js alg-0a > media/voz/alg-0a/frases.json
#   video/.venv-audio/Scripts/python.exe -X utf8 tools/explora-voz-eleven.py alg-0a [nilton|sofia]
# Deja media/voz/<lección>/<clave>.m4a y voz.json; se suben con node tools/subir-voz.js <lección>.
# Lo ya generado no se vuelve a pedir. Llave: ELEVENLABS_API_KEY o ~/.zuka/elevenlabs_key.txt (nunca en el repositorio).
import hashlib, json, os, subprocess, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np, soundfile as sf

MODEL = 'eleven_v4_turbo'
# Voces colombianas de la cuenta; la lección elige una con el segundo argumento (por defecto Nilton). Una lección = una voz.
VOCES = {'nilton': '57Zk2fTHX6fnrs8DtTnO',    # Nilton - Deep Colombian Narrator (alg-0a)
         'sofia': 'b2htR0pMe28pYwCY9gnP'}     # Sofía - Natural and Conversational (alg-0b, pedido del 2026-12-05)
VOICE = VOCES['nilton']
AJUSTES = {'stability': 0.5, 'similarity_boost': 0.75, 'style': 0.0, 'speed': 1.0}
ROOT = Path(__file__).resolve().parent.parent
KEYFILE = Path.home() / '.zuka' / 'elevenlabs_key.txt'
HILOS = 3
COSTO = []

def api_key():
    k = os.environ.get('ELEVENLABS_API_KEY', '').strip() or (KEYFILE.read_text(encoding='utf8').strip() if KEYFILE.exists() else '')
    if not k: sys.exit(f'No hay llave: crea {KEYFILE}')
    return k

def clave(h):
    return hashlib.sha1(f'eleven|{MODEL}|{VOICE}|{json.dumps(AJUSTES, sort_keys=True)}|{h}'.encode()).hexdigest()[:12]

def tts(key, texto, antes, despues):
    cuerpo = json.dumps({'text': texto, 'model_id': MODEL, 'language_code': 'es', 'voice_settings': AJUSTES,
                         'previous_text': antes, 'next_text': despues}).encode('utf8')
    url = f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128'
    for intento in range(6):
        req = urllib.request.Request(url, data=cuerpo, method='POST',
                                     headers={'xi-api-key': key, 'Content-Type': 'application/json; charset=utf-8'})
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                COSTO.append(int(r.headers.get('character-cost') or 0))   # créditos que cobró ElevenLabs
                return r.read()
        except urllib.error.HTTPError as e:
            msg = e.read().decode('utf8', 'replace')[:300]
            if e.code in (401, 402) and 'quota' in msg: sys.exit('Se acabaron los créditos de ElevenLabs (sigue donde iba al recargar): ' + msg)
            if e.code in (401, 403): sys.exit('La llave no sirve: ' + msg)
            if e.code in (429, 500, 502, 503) and intento < 5:
                s = 5 * 2 ** intento; print(f'  error {e.code}; reintento en {s} s', flush=True); time.sleep(s); continue
            raise RuntimeError(f'{e.code}: {msg}')
        except (urllib.error.URLError, TimeoutError):
            if intento < 5: time.sleep(5 * 2 ** intento); continue
            raise

def decodifica(mp3):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', '-', '-f', 'f32le', '-ac', '1', '-ar', '44100', '-'],
                         input=mp3, capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy(), 44100

def recorta(x, r):
    # Silencio de los bordes fuera (deja 80 ms), para que el ritmo lo marque la frase y no el aire.
    a = np.abs(x); u = max(0.01, a.max() * 0.02); idx = np.where(a > u)[0]
    if len(idx) == 0: return x
    m = int(0.08 * r); return x[max(0, idx[0] - m): min(len(x), idx[-1] + m)]

def main(lid):
    out = ROOT / 'media' / 'voz' / lid
    frases = json.loads((out / 'frases.json').read_text(encoding='utf8'))
    man_p = out / 'voz.json'
    man = json.loads(man_p.read_text(encoding='utf8')) if man_p.exists() else {}
    # Si cambió la voz (o el texto), lo viejo sale de la lista de una vez: nunca suenan dos voces en la misma lección.
    claves = {fr['t']: clave(fr['h']) + '.m4a' for fr in frases}
    man = {t: v for t, v in man.items() if claves.get(t) == v.get('f')}
    vecinos = {fr['t']: (frases[i - 1]['h'] if i else '', frases[i + 1]['h'] if i + 1 < len(frases) else '') for i, fr in enumerate(frases)}
    faltan = [fr for fr in frases if not ((out / claves[fr['t']]).exists() and fr['t'] in man)]
    letras = sum(len(fr['h']) for fr in faltan)
    print(f'{lid}: {len(frases)} frases, faltan {len(faltan)} ({letras} letras ≈ {letras // 2} créditos)', flush=True)
    key = api_key()

    def una(fr):
        x, r = decodifica(tts(key, fr['h'], *vecinos[fr['t']]))
        x = recorta(x, r); x = x * (0.9 / (np.abs(x).max() or 1))
        f = out / claves[fr['t']]; wav = f.with_suffix('.wav')
        sf.write(wav, x, r, subtype='PCM_16')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(wav), '-ac', '1', '-c:a', 'aac', '-b:a', '48k', '-movflags', '+faststart', str(f)], check=True)
        wav.unlink()
        return fr['t'], {'f': f.name, 'd': round(len(x) / r, 2)}

    with ThreadPoolExecutor(HILOS) as pool:
        for i, (t, v) in enumerate(pool.map(una, faltan), 1):
            man[t] = v
            man_p.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf8')   # se guarda a cada paso
            if i % 10 == 0 or i == len(faltan): print(f'  {i}/{len(faltan)}', flush=True)
    vivos = set(claves.values())
    man = {t: v for t, v in man.items() if t in claves}
    man_p.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf8')
    for g in out.glob('*.m4a'):
        if g.name not in vivos: g.unlink()   # audios de frases que ya no existen o de otra voz
    seg = sum(v['d'] for v in man.values())
    print(f'Listo: {len(man)} frases, {seg:.0f} s de voz ({seg / 60:.1f} min), {sum(COSTO)} créditos en {out}', flush=True)

if __name__ == '__main__':
    if len(sys.argv) > 2:
        if sys.argv[2] not in VOCES: sys.exit('Voces: ' + ', '.join(VOCES))
        VOICE = VOCES[sys.argv[2]]
    main(sys.argv[1] if len(sys.argv) > 1 else 'alg-0a')
