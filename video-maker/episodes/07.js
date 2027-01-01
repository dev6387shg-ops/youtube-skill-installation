function sys(t,a){const h=i=>a==i?C.y:'#dfe6ee';const D='#33526f';
R(820,400,1000,440,12,'#1d4566','#dfe6ee',8);
x.fillStyle=D;x.fillRect(420,200,1300,90);x.strokeStyle=h(1);x.lineWidth=a==1?9:4;x.strokeRect(420,200,1300,90);T('SUPPLY DUCT',1000,245,40,a==1?C.y:C.w);
x.fillStyle='#4a3a35';x.fillRect(420,730,420,80);x.strokeStyle=h(3);x.lineWidth=a==3?9:4;x.strokeRect(420,730,420,80);T('RETURN',620,770,40,a==3?C.y:C.w);
[1000,1330,1640].forEach((X,i)=>{x.fillStyle=D;x.fillRect(X-40,290,80,110);x.fillStyle=h(2);x.beginPath();x.moveTo(X-40,396);x.lineTo(X+40,396);x.lineTo(X+85,428);x.lineTo(X-85,428);x.fill();if(a>=2)for(const s of [-1,0,1])flow(X+s*50,450,s*50,110,t+i*.2,C.cold)});
R(110,180,320,650,20,'#0e1a2b',h(0),a==0?10:5);T('AHU',270,235,58,h(0));fan(270,350,75,t,'#8fa6bd');T('Fan',270,455,36,C.mut);x.strokeStyle=C.cold;x.lineWidth=11;for(let i=0;i<5;i++){x.beginPath();x.moveTo(170,500+i*22);x.lineTo(370,500+i*22);x.stroke()}T('Coil',270,628,36,C.mut);R(170,665,200,60,6,'#7d6a55');T('Filter',270,765,36,C.mut);
if(a>=1)for(let i=0;i<9;i++){const X=440+((t*230+i*140)%1260);x.fillStyle=C.cold;x.beginPath();x.arc(X,275,9,0,7);x.fill()}
if(a>=3)for(let i=0;i<5;i++){const X=1000-((t*160+i*115)%570);x.fillStyle=C.hot;x.beginPath();x.arc(X,796,10,0,7);x.fill()}man(1200,780,1.3,C.warm);man(1480,780,1.3,C.warm)}
const dk=(w,n)=>t=>{R(-330,-w/2,660,w,8,'#33526f','#dfe6ee',7);for(let i=0;i<5;i++){const X=-310+((t*n+i*124)%620);arrow(X,0,Math.min(70,300-X),0,C.cold)}};
const S={hook(t){bg();sys(t,-1);x.fillStyle='rgba(14,26,43,.72)';x.fillRect(0,0,1920,890);T('DUCT KYA HOTA HAI?',960,430,160,C.y,'center',900)},
path(t,L){bg();const a=act(t,L);head(['1. AHU','2. Supply duct','3. Diffuser','4. Return duct'][a]);sys(t,a)},
size(t,L){two('Duct ka size',{n:'Chhota duct',c:C.hot,l:['Hawa tez, shor zyada','Fan par zor'],d:dk(80,420)},{n:'Bahut bada duct',c:C.cold,l:['Jagah zyada','Paisa zyada'],d:dk(260,90)},act(t,L),t)},
tips(t,L){pts('3 zaroori baatein',['Leakage nahi','Insulation lagaiye','Mod kam aur gol'],t,L,(a,t)=>{if(a==0){dk(150,200)(t);for(let i=0;i<3;i++)flow(-120+i*110,-85,0,-110,t+i*.2,C.cool);cross(0,190,1.2)}if(a==1){R(-350,-140,700,280,24,'#d9a35c');dk(170,200)(t);T('Insulation',0,205,60,C.y)}if(a==2){pipe([[-280,180],[-60,180]],120,'#33526f');x.strokeStyle='#33526f';x.lineWidth=120;x.beginPath();x.arc(-60,-20,200,Math.PI/2,0,true);x.stroke();pipe([[140,-20],[140,-220]],120,'#33526f');flow(-300,180,200,0,t,C.cold);flow(140,-40,0,-140,t,C.cold)}})},
end(t){nxt('Fan speed aur bijli','Aapne duct kahan dekha hai?')}};
function thumb(){th('DUCT KYA HOTA HAI?','AHU SE ROOM TAK',()=>{x.save();x.translate(100,-60);x.scale(.9,.8);sys(.4,2);x.restore()})}
