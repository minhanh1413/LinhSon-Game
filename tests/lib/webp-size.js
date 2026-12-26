// Width and height of a WebP file, whichever of the three encodings it uses.
globalThis.webpSize=bytes=>{
 const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),kind=String.fromCharCode(v.getUint8(15))
 if(kind==='X')return [(v.getUint32(24,true)&0xffffff)+1,(v.getUint16(27,true)|v.getUint8(29)<<16)+1]
 if(kind==='L'){const bits=v.getUint32(21,true);return [(bits&0x3fff)+1,(bits>>>14&0x3fff)+1]}
 return [v.getUint16(26,true)&0x3fff,v.getUint16(28,true)&0x3fff]
}
