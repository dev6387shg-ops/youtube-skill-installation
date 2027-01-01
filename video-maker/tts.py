import sys,json,re,difflib,os,numpy as np,soundfile as sf,sherpa_onnx as so
from kokoro_onnx import Kokoro
m,n=int(sys.argv[1]),int(sys.argv[2]); ids=sys.argv[3:]
k=Kokoro("models/kokoro.onnx","models/voices.bin"); w="models/sherpa-onnx-whisper-small/small"
asr=so.OfflineRecognizer.from_whisper(encoder=w+"-encoder.int8.onnx",decoder=w+"-decoder.int8.onnx",tokens=w+"-tokens.txt",language="hi",task="transcribe",num_threads=1)
N=lambda s:re.sub(r"[\s,.?!।]","",s); c=0
for id in ids:
    for i,l in enumerate(open(f"episodes/{id}.txt").read().strip().split("\n")):
        sc,hi,cap=l.split("|"); c+=1
        if c%n!=m: continue
        f=f"episodes/{id}_{i:02d}.wav"; h=f+".txt"
        if os.path.exists(f) and os.path.exists(h) and open(h).read()==hi: continue
        a,sr=k.create(hi,voice="hm_omega",speed=0.95,lang="hi"); a=np.asarray(a,dtype=np.float32).squeeze()
        st=asr.create_stream(); st.set_option("max_tokens_per_second","30"); st.accept_waveform(sr,a); asr.decode_stream(st)
        r=difflib.SequenceMatcher(None,N(hi),N(st.result.text)).ratio(); sf.write(f,a,sr); open(h,"w").write(hi)
        print(f"{id}:{i:02d} {len(a)/sr:.1f}s {r:.2f} {st.result.text[:170]}",flush=True)
