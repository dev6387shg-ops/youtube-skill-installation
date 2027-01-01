const ps=T=>.61094*Math.exp(17.625*T/(T+243.04)),W=(T,r)=>{const p=r*ps(T);return 622*p/(101.325-p)},cx=T=>260+T*28,cy=w=>800-w*21;
function curve(r,c,w){x.strokeStyle=c;x.lineWidth=w;x.beginPath();let f=1;for(let T=0;T<=45;T+=.5){const v=W(T,r);if(v>30)break;f?x.moveTo(cx(T),cy(v)):x.lineTo(cx(T),cy(v));f=0}x.stroke()}
function dot(T,w,c=C.y,r=18){x.fillStyle=c;x.beginPath();x.arc(cx(T),cy(w),r,0,7);x.fill()}
function chart(k,hi){bg();x.fillStyle='#0e1a2b';x.fillRect(cx(0),cy(30),cx(45)-cx(0),630);for(let T=0;T<=45;T+=5){x.strokeStyle='#2a4662';x.lineWidth=2;x.beginPath();x.moveTo(cx(T),800);x.lineTo(cx(T),170);x.stroke();T%10||window.T(T+'°',cx(T),832,34,hi=='x'?C.y:C.mut)}for(let w=0;w<=30;w+=5){x.strokeStyle='#2a4662';x.lineWidth=2;x.beginPath();x.moveTo(cx(0),cy(w));x.lineTo(cx(45),cy(w));x.stroke();if(w%10==0)T(w+' g',cx(45)+50,cy(w),34,hi=='y'?C.y:C.mut)}
if(k>1)[.8,.6,.4,.2].forEach(r=>{curve(r,'#5fa8d8',4)});if(k>0)curve(1,hi=='s'?C.y:C.cold,hi=='s'?12:8);T('Temperature (dry bulb) →',cx(22),868,34,hi=='x'?C.y:C.mut);x.save();x.translate(1655,480);x.rotate(-Math.PI/2);T('Paani (g per kg hawa) →',0,0,34,hi=='y'?C.y:C.mut);x.restore()}
const lab=(T,r,s)=>window.T(s,cx(T)-34,cy(W(T,r))-24,32,C.cool);
const DP=18.4,w0=W(30,.5);
function path(t,L,k){chart(2);dot(30,w0);T('30°C, 50%',cx(30)+130,cy(w0)-34,40,C.y);if(k>0){const e=k>1?1:ez((t-L[1]-1.5)/2);x.strokeStyle=C.y;x.lineWidth=7;x.setLineDash([18,14]);x.beginPath();x.moveTo(cx(30),cy(w0));x.lineTo(cx(30-(30-DP)*e),cy(w0));x.stroke();x.setLineDash([]);if(e>.98){dot(DP,w0,C.hot);T('Dew point ≈ 18°C',cx(8),cy(w0)-50,46,C.hot)}}}
const S={
hook(t){chart(2);x.fillStyle='rgba(14,26,43,.78)';x.fillRect(0,0,1920,890);T('HAWA KA NAKSHA',960,400,170,C.y,'center',900);T('Psychrometric chart',960,570,70)},
ax(t,L){const y=t>=L[1];chart(0,y?'y':'x');y?arrow(cx(45)-70,700,0,-380,C.y):arrow(cx(5),700,900,0,C.y);T(y?'Upar = zyada paani':'Daayein = garam',cx(22),440,80,C.y)},
sat(t,L){const b=t>=L[1];chart(b?2:1,b?'':'s');lab(28,1,'100%');if(b)[.8,.6,.4,.2].forEach((r,i)=>lab([31,35,40,42][i],r,r*100+'%'))},
pt(t,L){const a=act(t,L);path(t,L,a);if(a==2){pill('18°C se thandi satah = paani ki boondein',800,250,1050,C.cold,48)}},
cool(t,L){chart(2);const p=cl((t%5)/3.6),w2=W(12,1);x.strokeStyle=C.cold;x.lineWidth=9;x.beginPath();x.moveTo(cx(30),cy(w0));x.lineTo(cx(DP),cy(w0));for(let T=DP;T>=12;T-=.4)x.lineTo(cx(T),cy(W(T,1)));x.stroke();const T0=30-18*p;dot(T0,Math.min(w0,W(T0,1)),C.y,22);T('1. Thandi',cx(25),cy(w0)-40,44,C.y);T('2. Paani nikla',cx(8),cy(11),44,C.cold);drops(cx(5),cy(8),160,4,t,80);if(t>=L[1])pill('Temperature ↓   Nami ↓',720,250,820,C.y,56)},
recap(t,L){pts('Chart yaad rakhne ka tareeka',['Daayein = garam hawa','Upar = zyada paani','Curves = RH %'],t,[L[0],L[0]+1.8,L[0]+4])},
end(t){nxt('Kamre mein taazi hawa kyun?','Kya samajh nahi aaya?')}};
function thumb(){chart(2);path(9,[0,0],1);x.fillStyle='#0a1420';x.fillRect(0,600,1920,480);F('PSYCHROMETRIC CHART',960,745,150,1800,C.y,'center',900);F('AASAAN BHASHA MEIN',960,940,150,1800,C.w,'center',900)}
