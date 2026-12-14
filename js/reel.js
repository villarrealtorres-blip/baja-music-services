// Animated hero reel: editing, sound, motion FX and color scenes with glitch cuts
(function(){
  const cv=document.getElementById('reel');if(!cv)return;
  const x=cv.getContext('2d'),lab=document.getElementById('reel-label'),cnt=document.getElementById('reel-count'),
    bars=[...document.querySelectorAll('#reel-tracks i')],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const C={blue:'#3457e8',lime:'#d8f36a',coral:'#ff765f',sky:'#8fb8f0',cream:'#f6e9d2'};
  const scenes=[
    {name:'Cut · Pace · Story',word:'CUT',draw:edit},
    {name:'Dialogue · Mix · Sound design',word:'SOUND',draw:audio},
    {name:'Titles · Motion FX',word:'MOTION',draw:motion},
    {name:'Grade · Look · Finish',word:'COLOR',draw:color}];
  const DUR=2600,GL=180;let W=0,H=0,dpr=1,cur=-1;
  function size(){dpr=Math.min(2,window.devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
  new ResizeObserver(size).observe(cv);size();
  function word(w,t,col){const s=Math.min(W,H)*.34,k=Math.min(1,t*4);x.save();x.font='900 '+s+'px Inter,system-ui,sans-serif';x.textAlign='left';x.textBaseline='alphabetic';
    x.globalAlpha=.95;x.fillStyle=col;x.fillText(w,18-(1-k)*40,H*.52+s*.35);x.restore()}
  function edit(t,T){ // film strip racing, cut markers
    x.fillStyle='#14171c';x.fillRect(0,0,W,H);
    const fw=W/3.2,off=(T*.35)%fw,grads=[[C.coral,'#7a2f2a'],[C.sky,'#1d2d55'],[C.lime,'#4a5a12'],['#e9bd70','#5a3c12']];
    for(let i=-1;i<5;i++){const fx=i*fw-off,g=x.createLinearGradient(fx,0,fx+fw,H),c=grads[(i+Math.floor(T*.35/fw)+8)%4];g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);
      x.fillStyle=g;x.fillRect(fx+4,H*.14,fw-8,H*.62);x.fillStyle='#0c0f14';for(let h=0;h<10;h++){x.fillRect(fx+h*fw/10+3,H*.04,fw/20,H*.06);x.fillRect(fx+h*fw/10+3,H*.82,fw/20,H*.06)}}
    x.fillStyle='#fff';const cx=(t*W*1.4)%W;x.fillRect(cx,0,2,H);
    word('CUT',t,'#fff')}
  function audio(t,T){
    x.fillStyle='#0d1220';x.fillRect(0,0,W,H);const n=36,bw=W/n;
    for(let i=0;i<n;i++){const v=.12+.8*Math.abs(Math.sin(T/170+i*.55)*Math.cos(T/430+i*.19));const h=v*H*.8;
      x.fillStyle=v>.75?C.coral:v>.55?C.lime:C.blue;x.fillRect(i*bw+2,(H-h)/2,bw-4,h)}
    x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();for(let i=0;i<=W;i+=4){const y=H/2+Math.sin(i*.05+T/90)*H*.12*Math.sin(i*.01+T/700);i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke();
    word('SOUND',t,C.lime)}
  function motion(t,T){
    x.fillStyle=C.blue;x.fillRect(0,0,W,H);x.save();x.translate(W*.72,H*.45);
    for(let i=0;i<6;i++){x.rotate(T/900+i*.3);x.strokeStyle=i%2?C.lime:'#fff';x.lineWidth=3;const r=20+i*18+Math.sin(T/200+i)*6;x.strokeRect(-r,-r,r*2,r*2)}x.restore();
    for(let i=0;i<40;i++){const a=i*2.4+T/600,r=((T/8+i*37)%(W*.6));x.fillStyle=i%3?'#fff':C.coral;x.beginPath();x.arc(W*.72+Math.cos(a)*r,H*.45+Math.sin(a)*r*.6,2.5,0,7);x.fill()}
    x.fillStyle=C.coral;const sw=Math.min(1,t*3)*W*.55;x.fillRect(0,H*.78,sw,10);
    word('MOTION',t,'#fff')}
  function color(t,T){
    const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#f28a70');g.addColorStop(.4,'#e9bd70');g.addColorStop(.7,'#4b7b9c');g.addColorStop(1,'#222e48');x.fillStyle=g;x.fillRect(0,0,W,H);
    const sx=W*(.25+.5*(.5+.5*Math.sin(T/500)));x.save();x.beginPath();x.rect(0,0,sx,H);x.clip();x.fillStyle='rgba(120,120,120,.92)';x.globalCompositeOperation='saturation';x.fillRect(0,0,W,H);x.restore();
    x.fillStyle='#fff';x.fillRect(sx-1,0,2,H);x.font='700 10px Inter,system-ui,sans-serif';x.fillText('LOG',sx-34,44);x.fillText('GRADE',sx+8,44);
    for(let i=0;i<3;i++){const cx=W*.62+i*34,cy=H*.78;x.strokeStyle=['#ff6b6b','#7dff8a','#6ba6ff'][i];x.lineWidth=2;x.beginPath();x.arc(cx,cy,12,0,7);x.stroke();
      x.fillStyle=x.strokeStyle;x.beginPath();x.arc(cx+Math.cos(T/300+i*2)*6,cy+Math.sin(T/300+i*2)*6,3,0,7);x.fill()}
    word('COLOR',t,'#fff')}
  function glitch(T){ // RGB split slices
    
    for(let i=0;i<7;i++){const y=Math.random()*H,h=4+Math.random()*18,dx=(Math.random()-.5)*60;x.drawImage(cv,0,y*dpr,cv.width,h*dpr,dx,y,W,h)}
    x.globalCompositeOperation='screen';x.fillStyle='rgba(255,0,80,.18)';x.fillRect(4,0,W,H);x.fillStyle='rgba(0,200,255,.18)';x.fillRect(-4,0,W,H);x.globalCompositeOperation='source-over'}
  function hud(T,i){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(W-92,8,84,18);x.fillStyle='#fff';x.font='600 10px ui-monospace,Menlo,monospace';
    const f=Math.floor(T/41.7),p=n=>String(n).padStart(2,'0');x.fillText('00:'+p(Math.floor(f/1440)%60)+':'+p(Math.floor(f/24)%60)+':'+p(f%24),W-86,21);
    x.fillStyle=Math.floor(T/500)%2?'#ff4d4d':'rgba(255,77,77,.3)';x.beginPath();x.arc(14,16,4,0,7);x.fill()}
  const t0=performance.now();
  function frame(now){
    const T=Math.max(0,now-t0),i=Math.floor(T/DUR)%scenes.length,t=(T%DUR)/DUR;
    if(i!==cur){cur=i;lab.textContent=scenes[i].name;cnt.textContent='0'+(i+1)+' / 0'+scenes.length;bars.forEach(b=>b.style.width=(30+Math.random()*65)+'%')}
    scenes[i].draw(t,T);if(t*DUR<GL||t*DUR>DUR-60)glitch(T);hud(T,i);
    if(!still)requestAnimationFrame(frame)}
  requestAnimationFrame(frame);
})();
