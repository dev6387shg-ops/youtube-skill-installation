// node render.js shot 04 05   -> preview sheet and thumbnail
// node render.js render 04 05 -> final MP4
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');const [,,mode,...ids]=process.argv;
(async()=>{const b=await chromium.launch();for(const id of ids){// Episodes 01-03 are complete pages; the others add scenes to lib.html.
const page=`episodes/${id}.page.html`;fs.writeFileSync(`episodes/${id}.html`,fs.existsSync(page)?fs.readFileSync(page,'utf8'):fs.readFileSync('lib.html','utf8')+fs.readFileSync(`episodes/${id}.js`,'utf8')+'</script>');
const p=await b.newPage();p.on('pageerror',e=>console.log(id,'ERR',e.message));await p.goto('file://'+process.cwd()+`/episodes/${id}.html`);await p.addScriptTag({path:`episodes/${id}.tl.js`});await p.evaluate(()=>document.fonts.ready);
const save=(u,f)=>fs.writeFileSync(f,Buffer.from(u.split(',')[1],'base64'));
if(mode=='shot'){save(await p.evaluate(()=>{const n=tl.length+1,o=document.createElement('canvas');o.width=1920;o.height=Math.ceil(n/4)*270;const y=o.getContext('2d');tl.forEach((q,i)=>{const e=i+1<tl.length?tl[i+1].t0:tl.dur;draw(e-.5,tl);y.drawImage(c,(i%4)*480,Math.floor(i/4)*270,480,270)});thumb();y.drawImage(c,((n-1)%4)*480,Math.floor((n-1)/4)*270,480,270);return o.toDataURL('image/jpeg',.88)}),`episodes/${id}.sheet.jpg`);
save(await p.evaluate(()=>{thumb();const o=document.createElement('canvas');o.width=1280;o.height=720;o.getContext('2d').drawImage(c,0,0,1280,720);return o.toDataURL('image/jpeg',.93)}),`episodes/${id}.thumb.jpg`)}
else{const N=Math.round(await p.evaluate(()=>tl.dur)*25);const f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','25','-i','-','-i',`episodes/${id}.wav`,'-c:v','libx264','-threads','1','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-af','loudnorm=I=-15:TP=-1.5','-ar','48000','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',`episodes/${id}.mp4`],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<N;i+=10){const u=await p.evaluate(([i,e])=>{const o=[];for(;i<e;i++){draw(i/25,tl);o.push(c.toDataURL('image/jpeg',.93).slice(23))}return o},[i,Math.min(N,i+10)]);for(const q of u)if(!f.stdin.write(Buffer.from(q,'base64')))await new Promise(r=>f.stdin.once('drain',r))}f.stdin.end();await new Promise(r=>f.on('close',r));console.log(id,'done',N)}
await p.close()}await b.close()})()
