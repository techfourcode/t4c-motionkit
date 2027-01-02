(function(root, make) {
  const api = make();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof document !== "undefined") api.mount(document, root);
})(typeof globalThis !== "undefined" ? globalThis : this, function() {
  "use strict";
  const DURATION = 6, FPS = 60, WIDTH = 1440, HEIGHT = 900;
  const themes = {
    black: {bg:"#101010", panel:"#1b1b1b", line:"#363636", ink:"#f5f5f5", muted:"#b4b4b4", fill:"#e3e3e3", track:"#333333"},
    white: {bg:"#f4f4f4", panel:"#ffffff", line:"#d0d0d0", ink:"#171717", muted:"#555555", fill:"#242424", track:"#dedede"}
  };
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  function stateAt(seconds) {
    const t = clamp(Number.isFinite(seconds) ? seconds : 0, 0, DURATION);
    const u = clamp((t - .65) / 4.2, 0, 1);
    const p = u * u * (3 - 2 * u);
    return {time:t, progress:p, percent:Math.round(p * 100),
      frame:Math.min(DURATION * FPS - 1, Math.floor(t * FPS)),
      phase:t < .65 ? "Preparing" : t < 4.85 ? "Transferring" : "Complete"};
  }
  function box(g,x,y,w,h,r) {
    const k = Math.min(r,w/2,h/2);
    g.beginPath();g.moveTo(x+k,y);g.lineTo(x+w-k,y);g.quadraticCurveTo(x+w,y,x+w,y+k);
    g.lineTo(x+w,y+h-k);g.quadraticCurveTo(x+w,y+h,x+w-k,y+h);
    g.lineTo(x+k,y+h);g.quadraticCurveTo(x,y+h,x,y+h-k);
    g.lineTo(x,y+k);g.quadraticCurveTo(x,y,x+k,y);g.closePath();
  }
  function drawFrame(g, seconds, theme) {
    const s=stateAt(seconds), c=themes[theme] || themes.black;
    g.fillStyle=c.bg;g.fillRect(0,0,WIDTH,HEIGHT);
    g.strokeStyle=c.line;g.lineWidth=1;
    g.save();g.globalAlpha=.38;
    for(let x=0;x<=WIDTH;x+=48){g.beginPath();g.moveTo(x,0);g.lineTo(x,HEIGHT);g.stroke();}
    for(let y=0;y<=HEIGHT;y+=48){g.beginPath();g.moveTo(0,y);g.lineTo(WIDTH,y);g.stroke();}
    g.restore();
    box(g,120,132,1200,636,36);g.fillStyle=c.panel;g.fill();g.strokeStyle=c.line;g.lineWidth=2;g.stroke();
    g.textBaseline="alphabetic";g.textAlign="left";
    g.fillStyle=c.muted;g.font="600 22px system-ui, sans-serif";g.fillText("T4C / MOTIONKIT",174,198);
    g.fillStyle=c.ink;g.font="700 58px system-ui, sans-serif";g.fillText("Transfer state",174,291);
    g.fillStyle=c.muted;g.font="400 27px system-ui, sans-serif";g.fillText("A single timeline controls the state and progress.",176,339);
    g.textAlign="right";g.fillStyle=c.ink;g.font="700 64px system-ui, sans-serif";
    g.fillText(s.percent+"%",1262,457);
    g.textAlign="left";g.font="600 27px system-ui, sans-serif";g.fillText(s.phase,176,453);
    box(g,176,492,1086,18,9);g.fillStyle=c.track;g.fill();
    if(s.progress>0){box(g,176,492,Math.max(2,1086*s.progress),18,9);g.fillStyle=c.fill;g.fill();}
    const x=176+1086*s.progress;
    g.beginPath();g.arc(x,501,11,0,Math.PI*2);g.fillStyle=c.ink;g.fill();
    g.strokeStyle=c.panel;g.lineWidth=3;g.stroke();
    const stages=["Prepare","Transfer","Complete"],xs=[176,719,1262];
    stages.forEach((label,i)=>{
      g.textAlign=i===0?"left":i===2?"right":"center";
      g.fillStyle=(i===0 || (i===1&&s.time>=.65) || (i===2&&s.time>=4.85))?c.ink:c.muted;
      g.font="500 22px system-ui, sans-serif";g.fillText(label,xs[i],563);
    });
    g.textAlign="left";g.fillStyle=c.muted;g.font="500 20px system-ui, sans-serif";
    g.fillText("LOCAL STUDY / NO NETWORK",176,702);
    g.textAlign="right";g.fillText("FRAME "+String(s.frame).padStart(3,"0")+" / 359",1262,702);
    return s;
  }
  function renderAt(seconds,target,theme="black") {
    if(!target || !target.width || !target.height) throw new Error("A sized canvas target is required");
    const g=target.getContext("2d");
    if(!g)throw new Error("A 2D canvas context is required");
    const scale=Math.min(target.width/WIDTH,target.height/HEIGHT);
    g.save();
    try {
      g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,target.width,target.height);
      g.fillStyle=(themes[theme]||themes.black).bg;g.fillRect(0,0,target.width,target.height);
      g.translate((target.width-WIDTH*scale)/2,(target.height-HEIGHT*scale)/2);g.scale(scale,scale);
      drawFrame(g,seconds,theme);
    } finally {g.restore();}
    return target;
  }
  function mount(doc,win) {
    const canvas=doc.getElementById("scene"),seek=doc.getElementById("seek"),
      play=doc.getElementById("play"),time=doc.getElementById("time"),
      status=doc.getElementById("status"),themeButton=doc.getElementById("theme");
    const reduced=win.matchMedia("(prefers-reduced-motion: reduce)");
    let cursor=2.4,theme="black",frame=0,origin=0,playing=false;
    function display(t) {
      cursor=stateAt(t).time;renderAt(cursor,canvas,theme);
      seek.value=String(Math.round(cursor*FPS));seek.setAttribute("aria-valuetext",cursor.toFixed(2)+" seconds");time.value=cursor.toFixed(2)+" s";
    }
    function pause() {
      playing=false;if(frame)win.cancelAnimationFrame(frame);frame=0;
      play.textContent="Play";play.setAttribute("aria-pressed","false");
    }
    function tick(now) {
      if(!playing)return;
      const t=(now-origin)/1000;display(t);
      if(t>=DURATION){pause();status.textContent="Timeline complete";return;}
      frame=win.requestAnimationFrame(tick);
    }
    function start() {
      if(reduced.matches)return;
      if(cursor>=DURATION)display(0);
      playing=true;origin=win.performance.now()-cursor*1000;
      play.textContent="Pause";play.setAttribute("aria-pressed","true");
      status.textContent="Playing";frame=win.requestAnimationFrame(tick);
    }
    play.addEventListener("click",()=>playing?pause():start());
    seek.addEventListener("input",()=>{pause();display(Number(seek.value)/FPS);status.textContent="Frame selected";});
    doc.getElementById("reset").addEventListener("click",()=>{pause();display(0);status.textContent="Reset";});
    themeButton.addEventListener("click",()=>{
      theme=theme==="black"?"white":"black";doc.documentElement.dataset.theme=theme;
      doc.getElementById("brand").src=theme==="black"?"../assets/logo.svg":"../assets/logo-light.svg";
      themeButton.textContent=theme==="black"?"Black theme":"White theme";
      themeButton.setAttribute("aria-pressed",String(theme==="black"));display(cursor);
    });
    doc.getElementById("save").addEventListener("click",()=>{
      pause();canvas.toBlob(blob=>{
        if(!blob){status.textContent="Could not encode PNG";return;}
        const url=win.URL.createObjectURL(blob),a=doc.createElement("a");
        a.href=url;a.download="t4c-frame-"+String(stateAt(cursor).frame).padStart(3,"0")+".png";a.click();
        win.setTimeout(()=>win.URL.revokeObjectURL(url),1000);status.textContent="Frame saved";
      },"image/png");
    });
    function syncMotion() {
      if(reduced.matches){pause();play.disabled=true;status.textContent="Reduced motion: use the timeline.";}
      else {play.disabled=false;status.textContent="Ready";}
    }
    reduced.addEventListener("change",syncMotion);syncMotion();
    const ready=Promise.resolve(doc.fonts && doc.fonts.ready).then(()=>display(cursor));
    win.t4cFrameInspector={duration:DURATION,fps:FPS,ready,pause,
      renderAt:(t,target=canvas,palette="black")=>renderAt(t,target,palette)};
  }
  return {DURATION,FPS,WIDTH,HEIGHT,stateAt,drawFrame,renderAt,mount};
});