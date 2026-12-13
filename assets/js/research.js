// Two streams share a moving path, then separate into individual trajectories.
const canvas = document.getElementById('stream');
const control = document.getElementById('motion');
if (canvas && canvas.getContext('2d')) {
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches, visible = false, frame = 0, then = 0, phase = 0;
  let width, height;
  const {sin, cos, PI} = Math;
  function point(u, spread, band) {
    const angle = u * 6.9 + phase * .47 + band * PI;
    const twist = spread * (.77 + .24 * cos(u*9 - phase*.6));
    const radius = (.22 + .052 * sin(u * 12 + phase * .43)) * (.75 + .28 * cos(4.9*u-2.5));
    const depth = cos(angle + twist);
    return [width * (u + .046 * depth * sin(PI*u)),
      height * (.51 + .046 * sin(u*9 - phase*.49) + radius * sin(angle + twist) + spread*.064),
      depth];
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    const steps = width < 520 ? 68 : 112;
    const strands = width < 520 ? 23 : 35;
    for (let b=0; b<2; b++) {
      const gradient = ctx.createLinearGradient(0,0,width,0);
      gradient.addColorStop(0,'rgba(71,118,255,0)');
      gradient.addColorStop(.27,b ? '#53abfa' : '#315bf2');
      gradient.addColorStop(.64,b ? '#3f70ff' : '#2446cd');
      gradient.addColorStop(1,b ? '#a7cfff' : '#658dff');
      ctx.strokeStyle=gradient;
      for (let j=0;j<strands;j++) {
        const v = j/(strands-1)*2-1;
        ctx.beginPath();
        ctx.globalAlpha=.38+.22*cos(v*3+phase*.3);
        ctx.lineWidth=j%7===0?1.25:.74;
        for(let i=0;i<=steps;i++){
          const [x,y]=point(i/steps,v,b);
          if(i===0) ctx.moveTo(x,y);
          else ctx.lineTo(x,y);
        }
        ctx.stroke();
      }
      for(let j=0;j<14;j++){
        const u=(phase*(.045+(j%4)*.005)+j*.283+b*.19)%1;
        const [x,y,z]=point(u,((j*7)%13)/6-1,b);
        ctx.globalAlpha=Math.min(1,u*4,(1-u)*10);
        ctx.fillStyle=b?'#217be5':'#233ecc';
        ctx.strokeStyle='white';
        ctx.lineWidth=1.5;
        ctx.beginPath();
        ctx.arc(x,y,3+z*1.35,0,2*PI);
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.globalAlpha=1;
  }
  function resize(){
    const ratio=Math.min(window.devicePixelRatio||1,2);
    width=canvas.clientWidth;
    height=canvas.clientHeight;
    canvas.width=Math.round(width*ratio);
    canvas.height=Math.round(height*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    draw();
  }
  function tick(now){
    if(now-then>=40){
      phase+=Math.min(now-then,90)/1000;
      then=now;
      draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);
    if(!paused && visible && !document.hidden){
      then=performance.now();
      frame=requestAnimationFrame(tick);
    }
    control.setAttribute('aria-label',paused?'Play background animation':'Pause background animation');
    control.classList.toggle('paused',paused);
  }
  control.hidden=false;
  control.addEventListener('click',()=>{paused=!paused;sync()});
  reduced.addEventListener('change',()=>{paused=reduced.matches;sync()});
  document.addEventListener('visibilitychange',sync);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  resize();
  sync();
}
const filters=document.querySelector('.filters');
if(filters){
  const buttons=filters.querySelectorAll('button');
  const cards=document.querySelectorAll('[data-groups]');
  function filter(group) {
    buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.group===group));
    let count=0;
    cards.forEach(card=>{
      card.hidden=group!=='all'&&!card.dataset.groups.split(' ').includes(group);
      if(!card.hidden) count++;
    });
    document.getElementById('total').textContent=String(count).padStart(2,'0');
  }
  buttons.forEach(b=>b.addEventListener('click',()=>filter(b.dataset.group)));
  filters.hidden=false;
}
const copy=document.querySelector('.copy-bib');
if(copy && navigator.clipboard){
  copy.hidden=false;
  copy.addEventListener('click',async()=>{
    const code=document.getElementById('bibtex');
    try{
      await navigator.clipboard.writeText(code.textContent);
      copy.textContent='Copied ✓';
    }catch{
      const sel=getSelection(),range=document.createRange();
      range.selectNodeContents(code);
      sel.removeAllRanges();
      sel.addRange(range);
      copy.textContent='Text selected';
    }
    setTimeout(()=>copy.textContent='Copy BibTeX',1900);
  });
}
