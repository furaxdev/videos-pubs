import sys,numpy as np,soundfile as sf
from nara_wpe.wpe import wpe
from nara_wpe.utils import stft,istft
a,sr=sf.read(sys.argv[1]); a=a if a.ndim==1 else a.mean(1)
Y=stft(a[None,:],size=1024,shift=256)            # (1,T,F)
Y=Y.transpose(2,0,1)                              # (F,D,T)
Z=wpe(Y,taps=10,delay=2,iterations=5,statistics_mode='full')
z=istft(Z.transpose(1,2,0),size=1024,shift=256)[0][:len(a)]
z=z/np.max(np.abs(z))*np.max(np.abs(a))
sf.write(sys.argv[2],z,sr)
