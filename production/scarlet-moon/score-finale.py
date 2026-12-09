"""Original procedural score and Foley for Scarlet Moon season two.
No samples or third-party music. Outputs stereo 48 kHz stems for voice-over.
"""
import sys
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io.wavfile import write

sr=48000
length=120
n=sr*length
rng=np.random.default_rng(2701926+int(sys.argv[2]))
out=Path(sys.argv[1] if len(sys.argv)>1 else "audio")
out.mkdir(parents=True,exist_ok=True)
music=np.zeros((n,2),np.float32)
fx=np.zeros((n,2),np.float32)

def add(track,start,sig,pan=0,amp=1):
    start=int(start*sr); end=min(n,start+len(sig))
    if start>=end:return
    sig=sig[:end-start]*amp
    track[start:end,0]+=sig*np.sqrt((1-pan)/2)
    track[start:end,1]+=sig*np.sqrt((1+pan)/2)

def envelope(t,d,a=.2,r=.5):
    return np.minimum(1,t/max(a,.001))*np.minimum(1,np.maximum(0,d-t)/max(r,.001))

def drone(start,d,f,amp):
    t=np.arange(int(d*sr))/sr
    sig=(np.sin(2*np.pi*f*t+.2*np.sin(2*np.pi*.15*t))+.18*np.sin(2*np.pi*(f*2.008)*t)+.09*np.sin(2*np.pi*(f*3.02)*t))*envelope(t,d,1,1.6)
    add(music,start,sig,-.2,amp)

def piano(start,f,amp=.06,d=3.2,pan=0):
    t=np.arange(int(d*sr))/sr
    sig=sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(1.05+k*.3))/k**1.4 for k in range(1,6))*np.minimum(1,t/.015)*envelope(t,d,.015,.45)
    add(music,start,sig,pan,amp)

def noise(start,d,lo,hi,amp,pan=0,attack=.05,release=.3):
    t=np.arange(int(d*sr))/sr
    raw=rng.normal(0,1,len(t))
    sig=sosfilt(butter(2,[lo,hi],btype='bandpass',fs=sr,output='sos'),raw)
    add(fx,start,sig*envelope(t,d,attack,release),pan,amp)

def thud(start,amp=.18,f=62):
    t=np.arange(int(.45*sr))/sr
    sig=np.sin(2*np.pi*(f*t-19*t*t))*np.exp(-t*15)*np.minimum(1,t/.008)
    add(fx,start,sig,0,amp)


import json
ep=int(sys.argv[2])
shots=next(x['shots'] for x in json.loads(Path(__file__).with_name('finale-cues.json').read_text()) if int(x['num'])==ep)
for i,s in enumerate(shots):
    st=s['a']; d=s['b']-st; mode=s['set']
    root=[41.2,46.25,36.71,49,55,43.65,51.91,38.89,61.74,41.2,65.41,73.42][ep-13]
    f=root*[1,1.125,1.333,1.5][(i+ep)%4]
    drone(st,d,f,.037 if ep>=23 else .047)
    drone(st,d,f*1.013,.018)
    piano(st+.3,f*4,.038,3.8,(-1)**i*.35)
    if mode in ('moon','alley','city','dawn','grave'):
        noise(st,d,550,8500,.018,-.5,.4,.7)
    if mode in ('corridor','hall'):
        for k in [1.1,2.1,3.1,4.1]:
            thud(st+k,.075,96)
            noise(st+k,.16,280,3500,.035,.25,.006,.12)
    if mode=='door':
        noise(st+1.5,2.1,180,3300,.05,.4,.1,.4)
        thud(st+4,.12,78)
    if mode=='hands':
        noise(st+2,.65,800,5500,.035,-.2,.06,.35)
        piano(st+3,f*6,.042,3.2,.3)
    if mode=='archive':
        noise(st+2,.45,1100,6500,.04,.3,.04,.3)
    if mode=='studio':
        noise(st+1.2,.9,850,4200,.028,-.3,.07,.45)
        noise(st+5.8,.65,1400,6000,.024,.3,.06,.3)
    if mode=='void':
        noise(st,d,90,1200,.024,-.3,.8,.9)
        piano(st+2,f*6.02,.034,4.0,.4)
        if ep<=22:
            thud(st+4,.105,47)
    if mode=='grave' or mode=='dawn':
        piano(st+3,f*5,.026,4.5,.25)
    if mode=='mirror':
        noise(st,1.5,140,2300,.048,0,.4,.6)
        for k in [2,3,4,5,6,7]:
            thud(st+k,.1,58)
        if 19<=ep<=22 and i>=8:
            for k in range(10):
                noise(st+5+k*.13,.18,2200,11500,.06,(-1)**k*.6,.002,.15)
    if i>=10 and ep<=22:
        for k in np.arange(.5,min(d-.2,8),.75):
            thud(st+float(k),.1,55)
if ep<=22: thud(119.1,.22,58)
else: piano(117.5,293.66,.035,2.4,0)
for name,track in [('music',music),('effects',fx)]:
    write(out/(name+'.wav'),sr,np.clip(track,-1,1).astype(np.float32))
