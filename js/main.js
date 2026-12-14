document.querySelector('.menu-toggle').addEventListener('click',()=>{const n=document.querySelector('.nav');n.style.display=n.style.display==='flex'?'none':'flex';n.style.position='absolute';n.style.top='78px';n.style.right='5vw';n.style.background='#111';n.style.padding='18px';n.style.flexDirection='column';n.style.alignItems='stretch';});
document.querySelectorAll('[data-placeholder]').forEach(btn=>btn.addEventListener('click',()=>alert('Media placeholder: replace this block with your showreel or selected-work video/audio.')));

// Post-production timeline: waveforms, moving playhead and timecode
(function(){
  const tr=document.getElementById('nle-tracks');if(!tr)return;
  const ph=document.getElementById('nle-ph'),tc=document.getElementById('nle-tc'),clips=[...tr.querySelectorAll('.clip')];
  tr.querySelectorAll('.wave').forEach((s,j)=>{let d='';for(let i=0;i<200;i+=2){const h=4+Math.abs(Math.sin(i*.13+j)*Math.cos(i*.031))*22;d+='M'+i+' '+(15-h/2)+'v'+h}s.innerHTML='<path d="'+d+'" stroke="currentColor" stroke-width="1.2"/>'});
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches,pad=n=>String(n).padStart(2,'0'),t0=performance.now();
  function frame(now){
    const lab=tr.querySelector('.nle-lab').offsetWidth,W=tr.offsetWidth-lab,p=still?.42:((now-t0)/9000)%1,x=lab+p*W;
    ph.style.left=x+'px';
    const f=Math.floor(p*90*24);tc.textContent='01:'+pad(Math.floor(f/1440))+':'+pad(Math.floor(f/24)%60)+':'+pad(f%24);
    const base=tr.getBoundingClientRect().left;
    clips.forEach(c=>{const r=c.getBoundingClientRect();c.classList.toggle('lit',base+x>r.left&&base+x<r.right)});
    if(!still)requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
