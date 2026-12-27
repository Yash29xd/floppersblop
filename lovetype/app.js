"use strict";

const $ = id => document.getElementById(id);
const result = $("result");
const demo = $("demo");
const drop = $("drop");
let selectedSong, current, downloadURL, example;
function showView(name) {
  for (const id of ["setup","busy","done"]) $(id).hidden=id!==name;
  demo.hidden=name!=="setup";
  canvas.hidden=name==="done";
  result.hidden=!canvas.hidden;
}
function reset(){
  result.pause(); result.removeAttribute("src"); result.load();
  $("download").removeAttribute("href");
  if(downloadURL) URL.revokeObjectURL(downloadURL);
  downloadURL=null; range=null;
  $("error").hidden=true;
  showView("setup");
  paint(null,4.2);
}
function report(message){$("error").textContent=message;$("error").hidden=false;}
for(const id of ["how","use","privacy"]) {
  $(id).onclick=()=>{
    $("heading").textContent=$(id).textContent;
    for(const k of ["how","use","privacy"]) $(k+"Text").hidden=id!==k;
    $("dialog").showModal();
  };
}
$("dialog").onclick=e=>{if(e.target===$("dialog")) $("dialog").close();};
$("add").onclick=()=>$("media").click();
$("choose").onclick=()=>$("audio").click();
function choose(file){
  selectedSong=file;
  $("track").textContent=file?file.name:"Adaptive chimes";
  $("clear").hidden=!file;
  $("choose").textContent=file?"Change":"Choose music";
  $("audio").value="";
}
$("audio").onchange=e=>choose(e.target.files[0]);
$("clear").onclick=()=>choose(null);
$("media").onchange=e=>{
  const file=e.target.files[0];e.target.value="";
  if(file) start(file);
};
window.addEventListener("dragover",e=>e.preventDefault());
window.addEventListener("drop",e=>e.preventDefault());
drop.ondragover=e=>{e.preventDefault();drop.classList.add("over");};
drop.ondragleave=()=>drop.classList.remove("over");
drop.ondrop=e=>{
  e.preventDefault();drop.classList.remove("over");
  if(e.dataTransfer.files.length===1) start(e.dataTransfer.files[0]);
  else report("Choose one photo or video at a time.");
};
$("again").onclick=()=>{choose(null);reset();};
$("cancel").onclick=()=>current?.abort();

function openMedia(file, url, signal) {
  const video=file.type.startsWith("video/") || /\.(mov|mp4|webm|m4v)$/i.test(file.name);
  const el=video?document.createElement("video"):new Image();
  if(video){el.muted=true;el.playsInline=true;el.preload="auto";}
  return new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>fail(),20000);
    function fail(){
      clearTimeout(timer);
      reject(new Error("Cannot read this file. Try a JPG, PNG or H.264 MP4."));
    }
    function ready(){
      clearTimeout(timer);
      if(video && (!el.videoWidth || !isFinite(el.duration) || el.duration<=0)) return fail();
      resolve(el);
    }
    signal.addEventListener("abort",()=>{el.removeAttribute("src");fail();},{once:true});
    el.onerror=fail;
    if(video)el.onloadeddata=ready;
    else el.onload=ready;
    el.src=url;
  });
}

// Read the brightness across the subject like a music box roll.
// Each column controls the pitch and strength of the next pluck.
function instrument(ac, output, media) {
  const scan=surface(16,12,true);
  const delay=ac.createDelay(),echo=ac.createGain();
  delay.delayTime.value=.345; echo.gain.value=.26;
  delay.connect(echo);echo.connect(output);echo.connect(delay);
  const scale=[0,2,4,7,9,12,14,16,19];
  let step=0;
  return (start, duration)=>{
    const until=ac instanceof OfflineAudioContext ? duration : ac.currentTime+.12;
    while(start+step*.4375<until && step*.4375<duration-.12){
      const when=start+step*.4375;
      scan.drawImage(media||sample.canvas,0,0,16,12);
      const column=scan.getImageData(step%16,0,1,12).data;
      let total=0;
      for(let i=0;i<column.length;i+=4) total+=column[i]+column[i+1]+column[i+2];
      const energy=total/(12*3*255);
      const degree=Math.min(8,Math.floor(energy*6)+[0,2,1,3][step%4]);
      const pitch=220*2**(scale[degree]/12);
      const voices=step%4===0 ? [pitch,110] : [pitch];
      for(const hz of voices) {
        const osc=ac.createOscillator(), envelope=ac.createGain();
        osc.frequency.value=hz;
        osc.type=hz===110?"sine":"triangle";
        const volume=hz===110 ? .16 : .105+.16*energy;
        envelope.gain.setValueAtTime(0,when);
        envelope.gain.linearRampToValueAtTime(volume,when+.014);
        envelope.gain.exponentialRampToValueAtTime(.0001,when+1.75);
        osc.connect(envelope);envelope.connect(output);envelope.connect(delay);
        osc.start(when);osc.stop(when+1.8);
      }
      step++;
    }
  };
}

function soundtrack(ac, dest, media, buffer, length) {
  const bus=ac.createGain();
  bus.connect(dest);
  const start=ac.currentTime+.045;
  bus.gain.setValueAtTime(buffer ? .85 : 1,start);
  bus.gain.setValueAtTime(buffer ? .85 : 1,start+length-.9);
  bus.gain.linearRampToValueAtTime(0,start+length);
  let tick=()=>{};
  if(buffer){
    const src=ac.createBufferSource();
    src.buffer=buffer;src.loop=true;src.connect(bus);src.start(start);src.stop(start+length);
  }else tick=instrument(ac,bus,media);
  return ()=>{
    tick(start,length);
    return Math.max(0,ac.currentTime-start);
  };
}
function stopExample(){
  if(!example)return;
  cancelAnimationFrame(example.frame);
  example.ac.close();example=null;
  $("playDemo").setAttribute("aria-label","Play example with sound");
  $("playDemo").querySelector("use").setAttribute("href","#play");
  $("played").style.transform="scaleX(0)";$("time").textContent="0:10";
  paint(null,4.2);
}
$("playDemo").onclick=()=>{
  if(example)return stopExample();
  const ac=new AudioContext();
  ac.resume();example={ac};
  const timer=soundtrack(ac,ac.destination,null,null,photoTime);
  $("playDemo").setAttribute("aria-label","Stop example");
  $("playDemo").querySelector("use").setAttribute("href","#pause");
  let next=0;
  function preview(){
    const t=timer();
    if(t>=photoTime)return stopExample();
    if(t>=next){
      paint(null,t);next=t+.038;
      $("played").style.transform="scaleX("+t/photoTime+")";
      $("time").textContent="0:"+String(Math.ceil(photoTime-t)).padStart(2,"0");
    }
    example.frame=requestAnimationFrame(preview);
  }
  preview();
};

function update(stage,percent,eta){
  $("stage").textContent=stage;$("percent").textContent=percent+"%";
  $("progress").value=percent;$("eta").textContent=eta;
}
function record(ac,media,buffer,signal){
  const formats=["video/mp4;codecs=avc1.420028,mp4a.40.2","video/mp4;codecs=avc1,mp4a.40.2","video/webm;codecs=vp8,opus","video/mp4","video/webm"];
  const mimeType=formats.find(type=>MediaRecorder.isTypeSupported(type));
  if(!mimeType)throw new Error("Recording isn't supported here. Try Chrome, Edge or Safari.");
  const video=media instanceof HTMLVideoElement;
  const length=video ? intro+media.duration : photoTime;
  const audio=ac.createMediaStreamDestination();
  // Cache a still so the intro never waits for the paused video decoder.
  let poster=media;
  if(video){
    const first=surface(1080,Math.round(1080*media.videoHeight/media.videoWidth));
    first.drawImage(media,0,0,first.canvas.width,first.canvas.height);
    poster=first.canvas;
  }
  paint(poster,0);
  const manual=typeof window.CanvasCaptureMediaStreamTrack?.prototype.requestFrame==="function";
  const stream=canvas.captureStream(manual ? 0 : 30);
  const track=stream.getVideoTracks()[0];
  stream.addTrack(audio.stream.getAudioTracks()[0]);
  return new Promise((resolve,reject)=>{
    const parts=[];
    const recorder=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:10500000,audioBitsPerSecond:160000});
    let raf,playing=false,last=-1,finished=false;
    function finish(error){
      if(finished)return;
      finished=true;cancelAnimationFrame(raf);
      if(video)media.pause();
      if(recorder.state!=="inactive")recorder.stop();
      stream.getTracks().forEach(track=>track.stop());
      if(error)reject(error);
      else update("Finishing video",99,"Saving audio and video...");
    }
    signal.addEventListener("abort",()=>finish(signal.reason),{once:true});
    recorder.onerror=()=>finish(new Error("Recording failed. Try a shorter clip in Chrome or Safari."));
    recorder.ondataavailable=e=>{if(e.data.size)parts.push(e.data);};
    recorder.onstop=()=>{
      if(!finished || !parts.length)return reject(new Error("Recording stopped early. Please try again."));
      resolve(new Blob(parts,{type:recorder.mimeType.split(";")[0]}));
    };
    recorder.start(1000);
    const timer=soundtrack(ac,audio,poster,buffer,length);
    const begin=performance.now();
    function draw(){
      if(finished)return;
      try{
        const t=timer();
        if(t>=intro && video && !playing){
          playing=true;
          media.play().catch(()=>finish(new Error("Video playback failed. Try H.264 MP4.")));
        }
        if(t>=length && (!video || media.ended || media.currentTime>=media.duration-.04))return finish();
        if(t>length+2 || (playing && !media.ended && t-intro-media.currentTime>1.5))
          return finish(new Error("Playback stalled. Try a shorter clip or close other tabs."));
        if(t-last>=1/32){
          paint(playing ? media : poster,t);
          if(manual)track.requestFrame();
          last=t;
          const elapsed=(performance.now()-begin)/1000;
          const left=Math.ceil((length-t)*elapsed/Math.max(.1,t));
          update(t<intro?"Building the intro":"Rendering portrait",Math.min(98,3+Math.floor(t/length*96)),
                 t<.35?"Estimating time...":"About "+Math.max(1,left)+"s left");
        }
        raf=requestAnimationFrame(draw);
      }catch(e){finish(e);}
    }
    draw();
  });
}

async function start(file) {
  if(current)return;
  stopExample();reset();
  if(!window.MediaRecorder || !canvas.captureStream || !window.AudioContext)
    return report("Please open LoveType in a recent Chrome, Edge or Safari browser.");
  current=new AbortController();
  const {signal}=current;
  const url=URL.createObjectURL(file);
  let ac,media;
  showView("busy");update("Reading file",1,"Estimating time...");
  try{
    ac=new AudioContext();
    await ac.resume();
    signal.throwIfAborted();
    media=await openMedia(file,url,signal);
    let song=null;
    if(selectedSong){
      update("Reading music",2,"Estimating time...");
      try { song=await ac.decodeAudioData(await selectedSong.arrayBuffer()); }
      catch {throw new Error("Cannot read this song. Try an MP3 or remove it.");}
    }
    signal.throwIfAborted();
    const accurate=await supportsMP4();
    signal.throwIfAborted();
    const blob=accurate ? await exportMP4(media,song,signal) : await record(ac,media,song,signal);
    signal.throwIfAborted();
    const ext=blob.type.includes("mp4")?"mp4":"webm";
    downloadURL=URL.createObjectURL(blob);
    result.src=downloadURL;
    $("download").href=downloadURL;
    $("download").download="LoveType."+ext;
    $("details").textContent="1080 x 1920 | "+ext.toUpperCase()+" | "+(blob.size/1e6).toFixed(1)+" MB";
    showView("done");
  }catch(e){
    reset();
    if(!signal.aborted || signal.reason.name!=="AbortError")report(signal.aborted?signal.reason.message:e.message);
  }finally{
    if(media){media.removeAttribute("src");if(media.load)media.load();}
    URL.revokeObjectURL(url);
    if(ac)ac.close();
    current=null;
  }
}
document.addEventListener("visibilitychange",()=>{
  if(document.hidden){
    stopExample();
    current?.abort(new Error("Recording stopped when this tab was hidden. Keep it visible during export."));
  }
});
reset();
