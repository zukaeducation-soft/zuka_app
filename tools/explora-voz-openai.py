# Voz de una explicación Explora con OpenAI (gpt-4o-mini-tts, voz «cedar», una de las dos que recomienda OpenAI): la que
# eligió el usuario el 2026-12-05, masculina, grave, con acento latino y un poco más rápida que la primera prueba. Hace lo mismo que tools/explora-voz.py (Gemini), pero una frase por petición:
# con la cuenta de pago no hay cuota que ahorrar y así no hay que cortar tandas en los silencios.
# Uso (desde la raíz del repositorio, con el Python de video/.venv-audio):
#   node tools/explora-frases.js icf-ma-base-4 > media/voz/icf-ma-base-4/frases.json
#   video/.venv-audio/Scripts/python.exe -X utf8 tools/explora-voz-openai.py icf-ma-base-4
# Deja media/voz/<lección>/<clave>.m4a y voz.json, igual que el de Gemini; se suben con node tools/subir-voz.js <lección>.
# Lo ya generado no se vuelve a pedir. Llave: OPENAI_API_KEY o ~/.zuka/openai_key.txt (nunca en el repositorio).
import hashlib, io, json, os, subprocess, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np, soundfile as sf

MODEL, VOICE, SPEED = 'gpt-4o-mini-tts', 'cedar', 1.1
INSTR = ('Voz masculina grave y cálida, español latinoamericano con acento colombiano. Ritmo ágil y natural, '
         'como un profesor entusiasta que explica con claridad, sin pausas largas.')
ROOT = Path(__file__).resolve().parent.parent
KEYFILE = Path.home() / '.zuka' / 'openai_key.txt'
HILOS = 4

def api_key():
    k = os.environ.get('OPENAI_API_KEY', '').strip() or (KEYFILE.read_text(encoding='utf8').strip() if KEYFILE.exists() else '')
    if not k: sys.exit(f'No hay llave: crea {KEYFILE}')
    return k

def clave(h):
    return hashlib.sha1(f'{MODEL}|{VOICE}|{SPEED}|{INSTR}|{h}'.encode()).hexdigest()[:12]

def tts(key, texto):
    cuerpo = json.dumps({'model': MODEL, 'voice': VOICE, 'input': texto, 'instructions': INSTR, 'speed': SPEED, 'response_format': 'wav'}).encode('utf8')
    for intento in range(6):
        req = urllib.request.Request('https://api.openai.com/v1/audio/speech', data=cuerpo, method='POST',
                                     headers={'Authorization': f'Bearer {key}', 'Content-Type': 'application/json; charset=utf-8'})
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                x, sr = sf.read(io.BytesIO(r.read()), dtype='float32')
                return (x if x.ndim == 1 else x.mean(1)), sr
        except urllib.error.HTTPError as e:
            msg = e.read().decode('utf8', 'replace')[:300]
            if e.code in (401, 403): sys.exit('La llave no sirve: ' + msg)
            if e.code == 429 and 'quota' in msg: sys.exit('Se acabó el saldo de OpenAI (sigue donde iba al recargar): ' + msg)
            if e.code in (429, 500, 502, 503) and intento < 5:
                s = 10 * 2 ** intento; print(f'  error {e.code}; reintento en {s} s', flush=True); time.sleep(s); continue
            raise RuntimeError(f'{e.code}: {msg}')
        except (urllib.error.URLError, TimeoutError) as e:
            if intento < 5: time.sleep(10 * 2 ** intento); continue
            raise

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
    faltan = [fr for fr in frases if not ((out / claves[fr['t']]).exists() and fr['t'] in man)]
    print(f'{lid}: {len(frases)} frases, faltan {len(faltan)} ({sum(len(fr["h"]) for fr in faltan)} letras)', flush=True)
    key = api_key()

    def una(fr):
        x, r = tts(key, fr['h'])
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
    print(f'Listo: {len(man)} frases, {seg:.0f} s de voz ({seg / 60:.1f} min) en {out}', flush=True)

if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'icf-ma-base-4')
