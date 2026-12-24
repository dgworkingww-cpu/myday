import json,pathlib,subprocess,re,concurrent.futures,sys
from PIL import Image
D=pathlib.Path(__file__).resolve().parents[1]; m=json.loads((D/'docs/tusnya-v16-media-batch2-manifest.json').read_text());base=D/'frontend-next/public/svoyak'
def verify(a):
 p=base/a['file']; k=a['kind']
 if k=='photo':
  with Image.open(p) as im:im.load();assert im.size==(a['width'],a['height']);return a['id'],k,im.size
 args=['ffmpeg','-hide_banner','-threads','1','-i',str(p)]
 if k=='audio':args+=['-af','volumedetect']
 args+=['-f','null','-']; proc=subprocess.run(args,capture_output=True,text=True,timeout=60); assert proc.returncode==0,(a['id'],proc.stderr[-200:]);
 if k=='audio':
  mean=re.findall(r'mean_volume: ([\-\d.]+) dB',proc.stderr); peak=re.findall(r'max_volume: ([\-\d.]+) dB',proc.stderr); assert mean and peak and float(peak[0])>-55,(a['id'],mean,peak);return a['id'],k,mean[0],peak[0],round(a['duration'],2)
 assert 'Audio:' not in proc.stderr.split('Stream mapping:')[0],a['id'];return a['id'],k,round(a['duration'],2)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
 for result in pool.map(verify,m['records']): print(*result,flush=True)
