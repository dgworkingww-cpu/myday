"""Render public question lines with the pinned Piper Russian voice, no API."""
import concurrent.futures
import hashlib
import json
import os
import pathlib
import re
import subprocess
import sys
import tempfile
import wave

import onnxruntime as ort
from piper_tts import PiperVoice, SynthesisConfig
from piper_tts.config import PiperConfig

INTRO = "Ведущий включён. Следующий вопрос прочитаю вслух."
REPLACE = [
 (r"6\s*[–−-]\s*7","сикс севен"),(r"\bTikTok\b","ТикТок"),(r"\bReels\b","Рилс"),
 (r"\bDiscord\b","Дискорд"),(r"\bYouTube\b","Ютуб"),(r"\bMACAN\b","Макан"),
 (r"\bOG Buda\b","Оу Джи Буда"),(r"\bVILLIAN\b","Виллиан"),(r"\bmadk1d\b","мэдкид"),
 (r"\bErling Core\b","Эрлинг кор"),(r"\bJet2holiday\b","Джет ту холидейс"),
 (r"\bScuba Dance\b","Скуба дэнс"),(r"\bMosquito Squish\b","Москито сквиш"),
 (r"\bASMR\b","эй эс эм ар"),(r"\bAFK\b","а эф ка"),(r"\bPOV\b","пи оу ви"),
 (r"\bWi[- ]?Fi\b","вай фай"),(r"\bNPC\b","эн пи си"),(r"\bDLC\b","ди эл си"),
]
VOICE=None
OUT=None
WARM=os.environ.get("TUSNYA_WARM_VOICE")=="1"

def init(source, output):
    global VOICE, OUT
    opts=ort.SessionOptions()
    opts.intra_op_num_threads=1
    opts.inter_op_num_threads=1
    with open(str(source)+".json",encoding="utf-8") as f:
        config=PiperConfig.from_dict(json.load(f))
    VOICE=PiperVoice(session=ort.InferenceSession(str(source),sess_options=opts,providers=["CPUExecutionProvider"]),config=config)
    OUT=output

def render(line):
    script="Ну что, погнали? Начинаем." if line==INTRO else line
    for pattern,read in REPLACE:
        script=re.sub(pattern,read,script,flags=re.IGNORECASE)
    script=re.sub(r"[\U0001F000-\U0001FAFF\uFE0E\uFE0F]", " ", script).strip()
    name="q-"+hashlib.sha256(line.encode()).hexdigest()[:16]+".mp3"
    with tempfile.TemporaryDirectory() as d:
        wav=pathlib.Path(d)/"line.wav"
        with wave.open(str(wav),"wb") as w:
            VOICE.synthesize_wav(script,w,syn_config=SynthesisConfig(length_scale=1.04 if WARM else .98,noise_scale=.60 if WARM else .53,noise_w_scale=.78 if WARM else .68,sentence_silence=.16 if WARM else .08))
        with wave.open(str(wav),"rb") as w:
            secs=w.getnframes()/w.getframerate()
        if not .25 <= secs <= 18:
            print("Unexpected speech length:",repr(line),secs,file=sys.stderr)
            return line,None
        subprocess.run(["ffmpeg","-v","error","-nostdin","-y","-threads","1","-i",str(wav),"-map_metadata","-1","-af","highpass=f=65,equalizer=f=180:t=q:w=0.9:g=1.5,equalizer=f=3100:t=q:w=1.0:g=-1.3,acompressor=threshold=0.15:ratio=2:attack=15:release=100:makeup=1.4,alimiter=limit=0.87" if WARM else "highpass=f=65,alimiter=limit=0.87","-ar","22050","-ac","1","-b:a","48k" if WARM else "32k",str(OUT/name)],check=True)
    assert (OUT/name).stat().st_size>1000
    return line,name

def main():
    source=pathlib.Path(sys.argv[1])
    output=pathlib.Path(sys.argv[2])
    output.mkdir(parents=True,exist_ok=True)
    lines=json.load(sys.stdin)
    if WARM and INTRO in lines: lines=[INTRO]+[line for line in lines if line!=INTRO]
    assert isinstance(lines,list) and 1 <= len(lines) <= 12000
    assert all(isinstance(line,str) and 1<=len(line)<=240 for line in lines)
    # Reuse content-addressed, already-published clips instead of rendering the
    # historical bank again every time a question batch changes.
    manifest={}
    for line in lines:
        name="q-"+hashlib.sha256(line.encode()).hexdigest()[:16]+".mp3"
        path=output/name
        if path.is_file() and path.stat().st_size>1000:
            manifest[line]=name
    missing=[line for line in lines if line not in manifest]
    pending=missing[:900 if WARM else 300]
    if pending:
        count=max(1,min(4,os.cpu_count() or 1,len(pending)))
        with concurrent.futures.ProcessPoolExecutor(max_workers=count,initializer=init,initargs=(source,output)) as pool:
            result={line:name for line,name in pool.map(render,pending,chunksize=3) if name}
        assert len(result)>=max(1,len(pending)*.97)
        manifest.update(result)
    print(f"Reused {len(manifest)-len(pending)} or more existing clips; remaining {len(lines)-len(manifest)} will use fallback.")
    (output/"manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,separators=(",",":")),encoding="utf-8")
    (output/"CREDITS.txt").write_text("Русский голос синтезирован Libre Piper. Денис (medium), модель Rhasspy / OHF-Voice, набор данных CC0. https://huggingface.co/rhasspy/piper-voices/tree/0ca208a/ru/ru_RU/denis/medium\n" if WARM else "Русский голос синтезирован Libre Piper. Дмитрий (medium), модель Rhasspy / OHF-Voice, набор данных CC0. https://huggingface.co/rhasspy/piper-voices/tree/0ca208a/ru/ru_RU/dmitri/medium\n")
    print(f"Rendered {len(manifest)} of {len(lines)} question lines.")

if __name__=="__main__":
    main()
