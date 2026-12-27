"use strict";

const canvas = document.querySelector("#canvas");
const ctx = canvas.getContext("2d", {alpha:false,willReadFrequently:true});
const intro = 3.5;
const photoTime = 10;
const clamp = x => Math.max(0, Math.min(1, x));
const ease = x => clamp(x) ** 2 * (3 - 2 * clamp(x));

function surface(w, h=w, read=false) {
  const c = document.createElement("canvas");
  c.width=w; c.height=h;
  return c.getContext("2d", {willReadFrequently:read});
}

// A fixed field keeps the letters steady while the portrait moves.
function makeSheet(scale, n) {
  const s = surface(n);
  s.fillStyle = "white";
  s.font = "bold " + 8.5*scale + "px Georgia, serif";
  s.textAlign = "center";
  s.textBaseline = "middle";
  const rows = Math.ceil(n / (22*scale));
  for (let y=-rows; y<=rows; y++) {
    for (let x=-rows; x<=rows; x++) {
      s.fillText("I love you", n/2+(44*x+y*17%44)*scale, n/2+y*11*scale, 41*scale);
    }
  }
  return s.canvas;
}
const small = makeSheet(2,2160);
const large = makeSheet(12,2592);
const words = surface(1080);
const light = surface(216,216,true);
const haze = surface(108);
const backdrop = surface(1080,1920);
const sample = surface(216);
const edge = ctx.createLinearGradient(0,0,0,1080);
edge.addColorStop(0,"transparent");
edge.addColorStop(.14,"white");
edge.addColorStop(.86,"white");
edge.addColorStop(1,"transparent");

function stillArt() {
  const sky = backdrop.createRadialGradient(540,730,40,540,730,1000);
  sky.addColorStop(0,"#401027"); sky.addColorStop(.63,"#19091b"); sky.addColorStop(1,"#0d0714");
  backdrop.fillStyle=sky; backdrop.fillRect(0,0,1080,1920);
  let seed=217;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<720;i++) {
    const x=rand()*1080, y=rand()*1820, size=rand()**5*3+1;
    backdrop.fillStyle="rgba(255,176,207,"+(rand()*.65)+")";
    backdrop.fillRect(x,y,size,size);
    if(i%34===0){
      backdrop.fillStyle="#ffccdc"; backdrop.fillRect(x-9,y,20,2); backdrop.fillRect(x,y-9,2,20);
    }
  }
  const heart = new Path2D("M108 195 C91 177 9 124 9 73 C9 16 77 5 108 52 C139 5 207 16 207 73 C207 124 125 177 108 195Z");
  sample.fillStyle="black"; sample.fillRect(0,0,216,216);
  sample.fillStyle="#ff94b0"; sample.shadowBlur=15; sample.shadowColor="#ff347c";
  sample.fill(heart); sample.strokeStyle="#fff"; sample.lineWidth=2; sample.stroke(heart);
  sample.shadowBlur=0; sample.clip(heart);
  const gleam=sample.createRadialGradient(68,58,4,91,84,108);
  gleam.addColorStop(0,"#fff9fa"); gleam.addColorStop(.35,"#ffb1c6");
  gleam.addColorStop(.78,"#fb5285"); gleam.addColorStop(1,"#ffe7f2");
  sample.fillStyle=gleam; sample.fillRect(0,0,216,216);
}
stillArt();

let range;
function portrait(media, t) {
  const zoom = 1 + .095*ease((t-intro)/(photoTime-intro));
  if(!media) {
    const size = 212 + 4*Math.sin(t*2.7);
    light.fillStyle="black";light.fillRect(0,0,216,216);
    light.drawImage(sample.canvas,(216-size)/2,(216-size)/2,size,size);
    return;
  }
  const w=media.videoWidth||media.naturalWidth||media.width, h=media.videoHeight||media.naturalHeight||media.height;
  const width=media.videoWidth ? 216 : 216*zoom, height=width*h/w;
  light.fillStyle="black";light.fillRect(0,0,216,216);
  light.drawImage(media,(216-width)/2,(216-height)/2,width,height);
  const frame=light.getImageData(0,0,216,216), data=frame.data;
  const hist=new Uint32Array(256);
  let count=0;
  for(let i=0;i<data.length;i+=4) {
    const l=(data[i]*54+data[i+1]*183+data[i+2]*19)>>8;
    data[i]=l;
    if(l>1){ hist[l]++; count++; }
  }
  function quantile(p){
    let target=count*p;
    for(let i=0;i<256;i++) if((target-=hist[i])<=0) return i;
    return 255;
  }
  const lo=quantile(.025),hi=quantile(.985);
  const target=hi-lo>42 ? [lo,hi] : [0,255];
  range=range ? range.map((v,i)=>.9*v+.1*target[i]) : target;
  for(let y=0;y<216;y++){
    const fade=height>=216?1:ease((height/2-Math.abs(y-108))/(height*.18));
    for(let x=0;x<216;x++){
      const i=4*(216*y+x);
      const l=clamp((data[i]-range[0])/(range[1]-range[0]))*fade;
      data[i]=Math.min(255,320*l); data[i+1]=245*l*l; data[i+2]=255*l;
    }
  }
  light.putImageData(frame,0,0);
}

function drawWords(text, zoom) {
  const sheet = zoom>=5 ? large : small;
  const side = 1080*(zoom>=5 ? 12 : 2)/zoom, offset=(sheet.width-side)/2;
  words.clearRect(0,0,1080,1080);
  words.globalAlpha=ease((19-zoom)/8);
  words.drawImage(sheet, offset,offset,side,side,0,0,1080,1080);
  if(zoom>11) {
    words.globalAlpha=1-words.globalAlpha;
    words.font="bold "+8.5*zoom+"px Georgia,serif";
    words.textBaseline="middle"; words.textAlign="center"; words.fillStyle="#fff";
    words.fillText(text,540,540,41*zoom);
  }
  words.globalAlpha=1;
}
function applyLight(t) {
  const reveal=ease((t-1.6)/1.7);
  words.globalCompositeOperation="source-in";
  words.drawImage(light.canvas,0,0,1080,1080);
  words.globalCompositeOperation="source-atop";
  words.fillStyle="rgba(255,218,237,"+(1-reveal)+")";
  words.fillRect(0,0,1080,1080);
  words.globalCompositeOperation="destination-in";
  words.fillStyle=edge;words.fillRect(0,0,1080,1080);
  words.globalCompositeOperation="source-over";
}
function glow() {
  haze.clearRect(0,0,108,108);
  haze.imageSmoothingQuality="high";
  haze.drawImage(words.canvas,0,0,108,108);
  ctx.save();
  ctx.globalCompositeOperation="lighter";
  ctx.drawImage(haze.canvas,0,242,1080,1080);
  ctx.drawImage(words.canvas,0,242);
  ctx.restore();
}

function render(media,t,zoom) {
  drawWords("I love you", zoom);
  portrait(media, t);
  applyLight(t);
  glow();
}
const lines=render.toString().split("\n").slice(1,-1).map(s=>s.trim());

function paint(media,t){
  const zoom=19**(1-ease((t-.75)/2.58));
  ctx.drawImage(backdrop.canvas,0,0);
  render(media,t,zoom);
  ctx.save();
  ctx.textAlign="center"; ctx.fillStyle="#fff2f7";
  ctx.font="italic 76px Georgia,serif";ctx.shadowColor="#ff689a";ctx.shadowBlur=22;
  const phrases=[["It started with","three words."],["I wrote them","over and over."],["And there","you were."]];
  const idx=t<1.38?0:t<3.12?1:2;
  ctx.globalAlpha=ease(Math.min(Math.abs(t-1.38),Math.abs(t-3.12))/.18);
  phrases[idx].forEach((line,i)=>ctx.fillText(line,540,158+i*87));
  ctx.restore();
  ctx.save();
  ctx.beginPath();ctx.roundRect(68,1312,944,358,32);
  ctx.fillStyle="#1d1021";ctx.shadowColor="#ed4e8a";ctx.shadowBlur=32;
  ctx.fill();ctx.strokeStyle="#c9769c";ctx.lineWidth=2;ctx.stroke();ctx.shadowBlur=0;
  ["#f580a9","#fbbe9f","#ad90ce"].forEach((c,i)=>{
    ctx.fillStyle=c;ctx.beginPath();ctx.arc(116+i*30,1358,8,0,2*Math.PI);ctx.fill();
  });
  ctx.font="29px Consolas, monospace";ctx.fillStyle="#e2bbd4";ctx.fillText("for_you.js",216,1368);
  ctx.fillStyle="#53304b";ctx.fillRect(69,1398,942,2);
  ctx.font="37px Consolas, monospace";
  lines.forEach((line,i)=>{
    const portion=clamp((t-.85*i)/.8);
    if(!portion)return;
    const y=1453+i*59;
    ctx.fillStyle="#a17e9f";ctx.fillText(i+1,114,y);
    ctx.fillStyle=i===0?"#ffa9cb":"#f5e8ff";
    ctx.fillText(line.slice(0,Math.floor(portion*line.length))+(portion<1?"|":""),181,y);
  });
  ctx.restore();
}
