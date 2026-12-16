import numpy as np, wave
sr=44100;D=42.5;N=int(sr*D);t=np.arange(N)/sr
out=np.zeros(N)
def pluck(f,start,amp,dur=4.2):
    n=int(dur*sr);s=int(start*sr)
    if s>=N:return
    n=min(n,N-s);tt=np.arange(n)/sr
    sig=np.zeros(n)
    for h in range(1,22):
        # jawari: rich upper harmonics that swell then fade
        a=(1/h**0.9)*(1+0.8*np.sin(np.pi*min(1,tt[-1]/dur))*np.exp(-((h-8)/6)**2))
        env=np.exp(-tt*(0.55+h*0.05))*(1-np.exp(-tt*60))
        swell=1+0.6*np.exp(-((tt-0.9)/0.7)**2)*(h>5)
        sig+=a*env*swell*np.sin(2*np.pi*f*h*tt*(1+0.0004*h)+h)
    out[s:s+n]+=amp*sig
Sa=130.81 # C3
pattern=[(Sa*1.5/2*2*0.5*2*0.5*1.0*2/2,0.8)]
seq=[Sa*0.75,Sa,Sa,Sa/2]  # Pa(low), Sa, Sa, Sa(low)
tm=0.0;i=0
while tm<D:
    pluck(seq[i%4],tm,0.22 if i%4!=3 else 0.28); tm+=1.05; i+=1
# soft pad (Sa + Pa) with slow LFO
pad=(np.sin(2*np.pi*Sa*t)+0.6*np.sin(2*np.pi*Sa*1.5*t)+0.4*np.sin(2*np.pi*Sa*2*t))*(0.5+0.5*np.sin(2*np.pi*t/9))
out+=0.05*pad
# shimmer bells occasionally
rng=np.random.default_rng(3)
for st in np.arange(1.5,D-3,3.3):
    f=Sa*4*rng.choice([1,1.125,1.25,1.5,1.6875,2]);n=int(3*sr);s=int(st*sr);tt=np.arange(n)/sr
    out[s:s+n]+=0.05*np.sin(2*np.pi*f*tt)*np.exp(-tt*1.4)
# fade
fi=np.minimum(1,t/1.5);fo=np.minimum(1,(D-t)/2.0);out*=fi*fo
out/=np.max(np.abs(out))*1.15
# simple stereo by delay
L=out;R=np.concatenate([np.zeros(300),out[:-300]])
st=np.stack([L,R],1)
w=wave.open('/home/user/gen/aud/tanpura.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((st*32767).astype(np.int16).tobytes());w.close()
print('ok')
