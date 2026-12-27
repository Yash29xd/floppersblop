"use strict";

const fps=30;
const videoConfig={codec:"avc1.420028",width:1080,height:1920,framerate:fps,bitrate:10500000,latencyMode:"realtime"};
const audioConfig={codec:"mp4a.40.2",sampleRate:48000,numberOfChannels:2,bitrate:160000};
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));

async function supportsMP4(){
  if(!window.VideoEncoder || !window.AudioEncoder || !window.Mp4Muxer)return false;
  try {
    return (await VideoEncoder.isConfigSupported(videoConfig)).supported &&
           (await AudioEncoder.isConfigSupported(audioConfig)).supported;
  }catch{return false;}
}

function seek(video,t,signal){
  if(Math.abs(video.currentTime-t)<.00001)return;
  return new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>end(new Error("Cannot seek this clip. Try converting it to H.264 MP4.")),8000);
    function cancel(){end(signal.reason);}
    function end(err){
      clearTimeout(timer);
      signal.removeEventListener("abort",cancel);
      video.onseeked=null;
      if(err)reject(err);else resolve();
    }
    signal.addEventListener("abort",cancel,{once:true});
    video.onseeked=()=>end();
    video.currentTime=t;
  });
}

// Encode at explicit timestamps. A slow device takes longer instead of losing frames.
async function exportMP4(media,song,signal){
  const video=media instanceof HTMLVideoElement;
  const frames=Math.ceil((video ? intro+media.duration : photoTime)*fps);
  const target=new Mp4Muxer.ArrayBufferTarget();
  const mux=new Mp4Muxer.Muxer({
    target,fastStart:"in-memory",firstTimestampBehavior:"offset",
    video:{codec:"avc",width:1080,height:1920,frameRate:fps},
    audio:{codec:"aac",numberOfChannels:2,sampleRate:48000}
  });
  let failure;
  const error=e=>{failure=e;};
  const v=new VideoEncoder({output:(chunk,meta)=>mux.addVideoChunk(chunk,meta),error});
  const a=new AudioEncoder({output:(chunk,meta)=>mux.addAudioChunk(chunk,meta),error});
  try {
    v.configure(videoConfig);a.configure(audioConfig);
    update("Scoring the reel",3,"Preparing audio...");
    const offline=new OfflineAudioContext(2,frames*1600,48000);
    soundtrack(offline,offline.destination,media,song,frames/fps)();
    const track=await offline.startRendering();
    for(let i=0;i<track.length;i+=1024){
      signal.throwIfAborted();
      if(failure)throw failure;
      const n=Math.min(1024,track.length-i), samples=new Float32Array(n*2);
      for(let channel=0;channel<2;channel++)
        track.copyFromChannel(samples.subarray(channel*n,(channel+1)*n),channel,i);
      const data=new AudioData({format:"f32-planar",numberOfChannels:2,numberOfFrames:n,
        sampleRate:48000,timestamp:Math.round(i*1e6/48000),data:samples});
      a.encode(data);data.close();
      if(a.encodeQueueSize>32)await sleep(5);
    }
    await a.flush();
    let average=0;
    const timestamp=i=>Math.round(i*1e6/fps);
    for(let i=0;i<frames;i++){
      const before=performance.now();
      signal.throwIfAborted();
      if(failure)throw failure;
      if(video && i>fps*intro)await seek(media,i/fps-intro,signal);
      paint(media,i/fps);
      const frame=new VideoFrame(canvas,{timestamp:timestamp(i),duration:timestamp(i+1)-timestamp(i)});
      v.encode(frame,{keyFrame:i%(fps*2)===0});
      frame.close();
      while(v.encodeQueueSize>4 && !failure){signal.throwIfAborted();await sleep(6);}
      if(i%3===0)await sleep(0);
      const elapsed=performance.now()-before;
      average=i ? .96*average+.04*elapsed : elapsed;
      if(i%5===0){
        const left=Math.max(1,Math.ceil(average*(frames-i)/1000));
        update(i<fps*intro?"Building the intro":"Rendering portrait",5+Math.floor(i/frames*93),
               i<15?"Estimating time...":"About "+left+"s left");
      }
    }
    update("Finishing video",99,"Saving audio and video...");
    await v.flush();
    if(failure)throw failure;
    mux.finalize();
    return new Blob([target.buffer],{type:"video/mp4"});
  }finally{
    if(v.state!=="closed")v.close();
    if(a.state!=="closed")a.close();
  }
}
