"""Original procedural score and Foley for Scarlet Moon episode 1.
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
rng=np.random.default_rng(2701899)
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

for st,d,f,a in [(0,5,49,.035),(5,13,55,.032),(18,17,55,.045),(35,10,58.27,.035),(45,9,46.25,.043),(54,11,55,.025),(65,12,41.2,.06),(77,10,55,.035),(87,10,46.25,.044),(97,17,41.2,.05),(114,4.4,36.7,.065)]:
    drone(st,d,f,a)
    drone(st,d,f*1.011,a*.36)
for st,f in [(2,220),(10,261.63),(17,207.65),(23,220),(26,329.63),(31,277.18),(37,220),(39,261.63),(58,220),(61,207.65),(67,185),(69,277.18),(72,220),(85,164.81),(91,207.65),(95,220),(106,185),(112,164.81)]:
    piano(st,f,.034,2.6,(-1 if int(st)%2 else 1)*.24)
# Continuous rain, stereo space and distant street wind.
for pan in [-.68,.68]:
    noise(5,49,650,10500,.027,pan,1.0,1.4)
    noise(54,11,1200,7300,.009,pan,1.0,1.1)
    noise(77,10,1000,6300,.007,pan,1.0,1.0)
for st in np.arange(5.2,9,.55):
    thud(float(st),.035,97)
    noise(float(st),.18,700,4500,.03,-.3 if int(st*2)%2 else .3,.008,.14)
for st in [0.35,1.08,2.02,3.12,4.1,36,36.68,38,38.62,77.2,77.78,79.1,114.2,115,115.73,116.4,117.04,117.65,119.23]:
    thud(st,.14 if st<119 else .25)
    if st<118:thud(st+.17,.055,74)
noise(50,4,65,1400,.045,-.1,.7,1.0)
noise(55,.45,600,5300,.08,0,.02,.3)
noise(56,.35,120,1400,.07,0,.02,.25)
# glass cracks at the nightmare beat
for i in range(16):
    st=75.35+i*.057
    noise(st,.19,2100,11500,.075,(-1+2*(i%5)/4),.002,.16)
thud(77,.12,80)
# buzzes, ringing phone and tiny key clicks
for st in [9.1,84.1,84.7,85.3,104.1,104.85]:
    t=np.arange(int(.28*sr))/sr
    add(fx,st,np.sin(2*np.pi*152*t)*envelope(t,.28,.02,.07),.25,.055)
for st in [97.25,98.15,99.05]:
    thud(st,.18,108)
    noise(st,.25,230,1800,.035,0,.004,.22)
noise(115.2,2.5,180,1900,.024,.25,.7,.6)
noise(117.8,.6,850,4900,.055,.2,.05,.3)
# Silence around the last line, except the final heartbeat.
music[int(117.8*sr):]*=np.linspace(1,0,n-int(117.8*sr))[:,None]
for name,track in [('music',music),('effects',fx)]:
    write(out/(name+'.wav'),sr,np.clip(track,-1,1).astype(np.float32))
