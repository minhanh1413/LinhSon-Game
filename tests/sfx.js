let count=0
const param={setValueAtTime(){},exponentialRampToValueAtTime(){}}
function node(){return {frequency:param,Q:{},gain:param,connect(){},start(){count++},stop(){}}}
class AudioContext{
 constructor(){this.state='running';this.currentTime=1;this.sampleRate=48000}
 createBuffer(c,n){return {getChannelData:()=>new Float32Array(n)}}
 createOscillator(){return node()}
 createBufferSource(){return node()}
 createBiquadFilter(){return node()}
 createGain(){return node()}
}
load('js/systems.js')
LS.enable()
for(const id of 'cast swing impact steel paw hurt fall pickup flame forge paper brew assemble break bell summon thunder qua1'.split(' ')){
 const before=count
 LS.sound(id)
 if(count===before)throw Error(id)
 LS.sound(id)
}
// Tiếng quà: đủ to, không vỡ, mức lớn dài hơn mức nhỏ, mức lớn chen được mức nhỏ.
let long=0
for(const id of ['qua1','qua2','qua3']){
 const w=LS.giftWave(id,48000),top=w.reduce((a,v)=>Math.max(a,Math.abs(v)),0)
 if(!(top>.85&&top<=.93)||w.length<=long||Math.abs(w[w.length-1])>.01)throw Error('wave '+id)
 long=w.length
}
const small=count
LS.sound('qua3');LS.sound('qua2')
if(count!==small+1)throw Error('gift overlap')
LS.meta.sound=false
const before=count
LS.sound('boss')
if(count!==before)throw Error('mute')
print('sfx OK')
