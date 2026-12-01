import sys,numpy as np,soundfile as sf,matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from scipy import signal
files=sys.argv[2:]; out=sys.argv[1]
fig,ax=plt.subplots(len(files),2,figsize=(13,3.2*len(files)))
ax=np.atleast_2d(ax)
for i,f in enumerate(files):
    a,sr=sf.read(f); a=a if a.ndim==1 else a.mean(1)
    fr,t,S=signal.spectrogram(a,sr,nperseg=1024,noverlap=768)
    ax[i,0].pcolormesh(t,fr/1000,10*np.log10(S+1e-12),vmin=-110,vmax=-30,shading="auto");ax[i,0].set_ylim(0,10);ax[i,0].set_title(f.split("/")[-1])
    fp,P=signal.welch(a,sr,nperseg=4096)
    ax[i,1].semilogx(fp,10*np.log10(P+1e-14));ax[i,1].set_xlim(60,12000);ax[i,1].grid(True,which="both",alpha=.3)
    # pics étroits = résonances
    sm=np.convolve(10*np.log10(P+1e-14),np.ones(25)/25,"same");d=10*np.log10(P+1e-14)-sm
    pk=[(round(fp[j]),round(d[j],1)) for j in signal.find_peaks(d,height=6,distance=8)[0] if 100<fp[j]<8000]
    print(f.split("/")[-1],"pics:",pk[:10])
plt.tight_layout();plt.savefig(out,dpi=70)
