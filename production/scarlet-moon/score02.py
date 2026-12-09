"""Original procedural score and Foley for Scarlet Moon episode 2.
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
rng=np.random.default_rng(2701926)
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

# Original score for the door, reunion, archive and mirror sequence.
for st,d,f,a in [(0,16,41.2,.047),(16,10,55,.026),(26,15,49,.035),(41,9,65.41,.039),(50,15,55,.033),(65,15,46.25,.04),(80,20,41.2,.05),(100,14,36.7,.053),(114,4.7,34.65,.052)]:
    drone(st,d,f,a)
    drone(st,d,f*1.013,a*.36)
for st,f in [(1,164.81),(17,220),(23,261.63),(30,207.65),(37,220),(42,329.63),(46,277.18),(50,220),(55,196),(61,185),(66,164.81),(72,207.65),(77,155.56),(86,185),(94,164.81),(102,130.81),(110,146.83)]:
    piano(st,f,.04,2.7,(-1 if int(st)%2 else 1)*.25)
for pan in [-.7,.7]:
    noise(0,40,850,8600,.014,pan,.5,1.3)
    noise(50,30,500,3900,.008,pan,1,1)
    noise(80,38,100,1500,.012,pan,1.1,1.3)
# Turning handle and door seals, distant hallway footsteps, knocks.
noise(.4,2.7,190,3400,.053,.4,.15,.4)
for st in [4.1,16.3,17.1,17.9,18.7,20.2]:
    thud(st,.085,99)
    noise(st,.24,420,2900,.05,.22,.006,.2)
noise(20.3,1.1,160,2400,.052,.25,.06,.3)
noise(22,.6,600,5200,.047,-.25,.04,.45)
# Fabric and contact, followed by dream transition.
for st in [36.4,41.5,43.2,46.0,50.2,55.7,60.1,65.3,90.3]:
    noise(st,.55,850,6500,.04,-.25,.05,.35)
for st in [0.4,1.25,2.2,3.2,8.2,9.3,10.5,11.4,41.5,42.4,43.3,44.1,45.1,85.5,87,89,91,93,95,96,98,100.1,101.2,102.2,103.3,104.4,110.1,111.1,112.1,113.1,114.1,114.9,115.7,116.5,117.2,118.0,119.25]:
    thud(st,.11 if st<119 else .23,58)
    if st<118.3: thud(st+.16,.045,76)
# Phone notification, ominous reflection and breaking glass.
for st in [4.2,55.15,55.85]:
    t=np.arange(int(.27*sr))/sr
    add(fx,st,np.sin(2*np.pi*151*t)*envelope(t,.27,.02,.08),.2,.065)
for st in [65,80,85,100,114]:
    noise(st,1.1,150,2300,.047,0,.4,.4)
for i in range(24):
    noise(95.6+i*.14,.22,2100,11500,.065,(-1+2*(i%7)/6),.002,.2)
for st in np.arange(110.2,118.4,.8):
    noise(float(st),.06,1800,6800,.1,.3,.001,.04)
music[int(117.7*sr):]*=np.linspace(1,0,n-int(117.7*sr))[:,None]
for name,track in [('music',music),('effects',fx)]:
    write(out/(name+'.wav'),sr,np.clip(track,-1,1).astype(np.float32))
