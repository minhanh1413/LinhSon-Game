"""Bỏ viền trắng còn sót khi tách nền: điểm ảnh sáng ở mép được trả về nét mực trong suốt.
Dùng: python3 tach_vien.py <folder ra> <ảnh...>   (ảnh nền trong, từng tách từ nền trắng)"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
def clean(im, holes=True):
    a=np.asarray(im.convert('RGBA')).astype(np.float32);rgb,al=a[...,:3],a[...,3]/255
    low=rgb.min(2);sat=rgb.max(2)-low;grey=sat<34
    clear=al<.08
    near=nd.binary_dilation(clear,iterations=2)&~clear
    # Mảng trắng nối liền ra ngoài: khói loang và khe hở sát mép.
    pale=(low>218)&grey
    flood=nd.binary_dilation(clear|near,mask=clear|near|pale,iterations=14)&pale
    pocket=np.zeros_like(clear)
    if holes:
        # Khe hở kín giữa tay và thân: trắng phẳng tuyệt đối, tranh vẽ thì không phẳng như vậy.
        lab,n=nd.label(low>234)
        if n:
            size=nd.sum_labels(np.ones_like(low),lab,range(1,n+1));mean=nd.mean(low,lab,range(1,n+1))
            pocket=nd.binary_dilation(np.isin(lab,1+np.flatnonzero((size>=14)&(mean>243))),iterations=1)&(low>140)
    zone=((near&grey)|flood|pocket)&~clear
    ink=np.clip(1-low/255,0,1)
    k=np.clip(ink*1.35,0,1)
    colour=np.clip((rgb-255*(1-ink[...,None]))/np.maximum(ink[...,None],.04),0,255)
    # Màu gốc của nét sẫm, không để mép đen kịt.
    colour=np.where(zone[...,None],np.maximum(colour,24),rgb)
    al=np.where(zone,al*k,al)
    al[al<.03]=0
    return Image.fromarray(np.dstack([colour,al*255]).round().astype(np.uint8))
if __name__=='__main__':
    out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
    for f in map(Path,sys.argv[2:]):clean(Image.open(f)).save(out/(f.stem+'.png'))
