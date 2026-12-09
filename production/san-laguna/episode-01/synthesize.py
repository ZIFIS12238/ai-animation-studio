import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
from pathlib import Path
SR=48000; N=SR*120; out=Path(__file__).parent
rng=np.random.default_rng(1907)
music=np.zeros((N,2),np.float32); fx=np.zeros_like(music)
def time(d):return np.arange(round(d*SR))/SR
def env(t,a,r):return np.minimum(1,t/a)*np.clip((len(t)/SR-t)/r,0,1)
def hz(n):return 440*2**((n-69)/12)
def put(b,x,at,g=1,p=0):
 i=round(at*SR);n=min(len(x),N-i);b[i:i+n,0]+=x[:n]*g*np.sqrt((1-p)/2);b[i:i+n,1]+=x[:n]*g*np.sqrt((1+p)/2)
def noise(at,d,lo,hi,g,p=0,a=.025,r=.2):
 t=time(d);x=sosfilt(butter(2,[lo,hi],btype='bandpass',fs=SR,output='sos'),rng.standard_normal(len(t)));put(fx,x*env(t,a,r),at,g,p)
def engine(at,d,g,p=0,up=True):
 t=time(d);f=45+(48*t/d if up else 36*(1-t/d))+6*np.sin(t*2);q=2*np.pi*np.cumsum(f)/SR;put(fx,(np.sin(q)+.42*np.sin(2*q)+.19*np.sin(3*q))*env(t,.3,.5),at,g,p)
def thud(at,d=.3,g=.2,p=0):
 t=time(d);x=(np.sin(2*np.pi*(82*t-28*t*t/d))+.22*rng.standard_normal(len(t)))*np.exp(-12*t)*env(t,.004,.08);put(fx,x,at,g,p)
def chime(at,notes,g=.055):
 for i,n in enumerate(notes):
  t=time(.45);put(fx,(np.sin(2*np.pi*hz(n)*t)+.19*np.sin(4*np.pi*hz(n)*t))*np.exp(-7*t)*env(t,.01,.09),at+i*.13,g)
# original noir synth chords, bass and restrained pulse
chords=[[45,52,55,60],[41,48,52,57],[43,50,53,58],[40,47,50,55]]
for j,at in enumerate(np.arange(0,120,4)):
 t=time(5.2)
 for k,n in enumerate(chords[j%4]):
  f=hz(n);put(music,(np.sin(2*np.pi*f*t+.22*np.sin(2*np.pi*.17*t))+.21*np.sin(2*np.pi*f*2.003*t))*env(t,1.1,1.4),at,.12 if k==0 else .058,[-.3,.45,-.5,.3][k])
for j,at in enumerate(np.arange(0,119.5,.75)):
 t=time(.64);f=hz(chords[int(at//4)%4][0]-12+(7 if j%8==6 else 0));put(music,(np.sin(2*np.pi*f*t)+.18*np.sin(4*np.pi*f*t))*env(t,.025,.32),at,.095)
 if j%4==2:
  t=time(.72);f=hz(chords[int(at//4)%4][2]+12);put(music,(np.sin(2*np.pi*f*t)+.24*np.sin(2*np.pi*f*2.01*t))*np.exp(-5*t)*env(t,.009,.12),at,.036,(-1)**(j//4)*.5)
t=np.arange(N)/SR
music*=np.interp(t,[0,1,16,33,50,67,75,85,94,103,105,110,114,117.7,119.3,120],[0,1,.83,.8,1.04,.9,.65,.82,1.08,1.03,.86,.75,.53,.42,0,0])[:,None]
# exterior atmosphere and selected synchronized effects
for at,d,g in [(0,15.8,.026),(16,16.9,.017),(50,4.2,.018),(67,18,.022),(85,35,.024)]:noise(at,d,180,1600,g,0,.7,.7)
engine(0,3.2,.072,-.1);chime(3.35,[64,60],.045)
for at in [16.4,16.86,17.31]:thud(at,.16,.045,-.22)
engine(20.7,3.2,.09,.22,False);noise(22.8,.7,850,3600,.065,.3,.06,.22);chime(29.6,[64,69],.04)
for at in [37.3,38,39.1,54.7,55.25,55.8]:noise(at,.14,900,4500,.05,.13,.01,.08)
thud(45.95,.28,.13,.4)
for at in [47.25,48.25,49.25]:chime(at,[69],.04)
engine(50,4.35,.105);noise(50.1,.75,800,4000,.055,-.2);noise(58.1,.24,1200,4800,.055);noise(62.65,.18,900,3400,.04)
engine(67,4.65,.065,.1);thud(68,.48,.21,.4);thud(68.34,.23,.09,.35);noise(71.85,.85,700,3900,.07,-.2);thud(73.1,.26,.12,.25);noise(73.2,.55,350,2400,.035,.25,.07,.17)
chime(75.8,[57,56],.038);thud(76.4,.21,.055)
engine(89.9,3.6,.075);engine(93.7,5.5,.08,-.2)
s=time(5.1);f=680+190*np.sin(2*np.pi*.7*s);put(fx,np.sin(2*np.pi*np.cumsum(f)/SR)*env(s,.7,1.25),93.9,.038,.45)
noise(99.25,3.7,95,680,.04,0,.6,.7);thud(100.2,.45,.075,.15);engine(102.85,2.4,.08);chime(105.6,[60,64,67,72],.055)
for at in [110.3,110.85,111.4]:thud(at,.19,.055,.15)
thud(117.6,.58,.105);fx*=np.clip((119.35-t)/.55,0,1)[:,None]
for name,b in [('music-raw',music),('effects-raw',fx)]:write(out/(name+'.wav'),SR,b)
