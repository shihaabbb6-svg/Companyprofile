
const pages=[...document.querySelectorAll('.spread')], jump=document.getElementById('jump');let n=0;
pages.forEach((p,i)=>{let label=i<2?p.dataset.title:`${String(2*(i-1)).padStart(2,'0')}–${String(2*(i-1)+1).padStart(2,'0')} · ${p.dataset.title}`;jump.add(new Option(label,i));});
function show(i){
  n=Math.max(0,Math.min(pages.length-1,Number(i)||0));
  pages.forEach((p,j)=>p.hidden=j!==n);
  // Request only the current and adjacent spreads. This avoids an 65+ MB initial load.
  for(const j of [n,n+1,n-1]){
    if(pages[j]) pages[j].querySelectorAll('img').forEach(img=>{img.loading='eager';});
  }
  jump.value=String(n);
  document.getElementById('prev').disabled=n===0;
  document.getElementById('next').disabled=n===pages.length-1;
  const concept=pages[n].dataset.aiConcept==='true';
  document.body.classList.toggle('has-ai-concept',concept);
  document.getElementById('concept-notice').hidden=!concept;
}
jump.addEventListener('change',()=>show(+jump.value));
document.getElementById('prev').addEventListener('click',()=>show(n-1));document.getElementById('next').addEventListener('click',()=>show(n+1));
document.querySelectorAll('.toc-link').forEach(b=>b.addEventListener('click',()=>show(+b.dataset.target)));
document.getElementById('pdf').addEventListener('click',async()=>{
  const button=document.getElementById('pdf'), label=button.textContent;
  button.disabled=true;button.textContent='Preparing PDF…';
  try{
    const images=[...document.querySelectorAll('.spread img')];
    images.forEach(img=>{img.loading='eager';});
    await Promise.all(images.map(img=>img.decode()));
    await document.fonts.ready;
    button.disabled=false;button.textContent=label;
    window.print();
  }catch(error){
    alert('Some catalogue images could not be loaded. Please refresh or check your internet connection and try again.');
  }finally{button.disabled=false;button.textContent=label;}
});
document.getElementById('full').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch(e){alert('Full screen is unavailable in this browser.')}});
let wheelTime=0,wheelSum=0;
document.getElementById('stage').addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaY)<2)return;e.preventDefault();let now=Date.now();if(now-wheelTime<560)return;wheelSum+=e.deltaY;if(Math.abs(wheelSum)<12)return;show(n+(wheelSum>0?1:-1));wheelTime=now;wheelSum=0;},{passive:false});
window.addEventListener('keydown',e=>{if(e.target.closest?.('select, input, textarea, [contenteditable]'))return;if(e.key===' '&&e.target.closest?.('button'))return;if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();show(n+1)}else if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();show(n-1)}else if(e.key==='Home'){e.preventDefault();show(0)}else if(e.key==='End'){e.preventDefault();show(pages.length-1)}});
let start=null;const stage=document.getElementById('stage');stage.addEventListener('touchstart',e=>{if(e.touches.length===1)start=[e.touches[0].clientX,e.touches[0].clientY];else start=null},{passive:true});stage.addEventListener('touchend',e=>{if(!start||!e.changedTouches.length)return;let dx=e.changedTouches[0].clientX-start[0],dy=e.changedTouches[0].clientY-start[1];const delta=Math.abs(dx)>Math.abs(dy)?dx:dy;if(Math.abs(delta)>65)show(n+(delta<0?1:-1));start=null},{passive:true});
show(0);
