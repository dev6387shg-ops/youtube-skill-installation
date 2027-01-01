import sys,json,numpy as np,soundfile as sf
for id in sys.argv[1:]:
    segs=[l.split("|") for l in open(f"episodes/{id}.txt").read().strip().split("\n")]; sr=24000; P=[np.zeros(int(sr*.4),np.float32)]; tl=[]; t=.4
    for i,s in enumerate(segs):
        a,_=sf.read(f"episodes/{id}_{i:02d}.wav",dtype="float32"); tl.append(dict(sc=s[0],cap=s[2],t0=round(t,3)))
        g=2.2 if i==len(segs)-1 else (.75 if segs[i+1][0]!=s[0] else .35); P+=[a,np.zeros(int(sr*g),np.float32)]; t=sum(map(len,P))/sr
    tl[0]["t0"]=0; sf.write(f"episodes/{id}.wav",np.concatenate(P),sr); open(f"episodes/{id}.tl.js","w").write("window.tl="+json.dumps(tl)+";tl.dur="+str(round(t,3)))
    print(id,round(t,1),[(q["sc"],int(q["t0"]//60),round(q["t0"]%60,1)) for i,q in enumerate(tl) if i==0 or tl[i-1]["sc"]!=q["sc"]])
