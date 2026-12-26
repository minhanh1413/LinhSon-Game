// Tiếng linh thú: đủ 35 hành động, đúng khoảng trong băng, tắt tiếng thì im, thiếu file thì trả false.
let phat=[],now=1
const clock={get currentTime(){return now}}
class AudioContext{
 constructor(){this.state='running';this.destination={}}
 get currentTime(){return clock.currentTime}
 createGain(){return {gain:{},connect(){}}}
 createBufferSource(){return {playbackRate:{},connect(){},stop(){},start(t,from,len){phat.push([from,len,this.playbackRate.value])}}}
}
class OfflineAudioContext{decodeAudioData(b,ok){ok({duration:44.4})}}
var window=globalThis,script,document={hidden:false,createElement:()=>script={},head:{append(){}}}
window.atob=()=>'x'
load('js/systems.js');load('js/linh-thu.js');load('js/thu-keu.js')
function ok(v,name){if(!v)throw Error(name)}
window.LS=LS;LS.enable()
const c={id:1,loai:0,canh:1}
ok(ThuKeu.play(c,'nhac')===false,'chưa tải thì trả false')
load('assets/audio/thu-keu.js');const mark=thuKeuData.mark
script.onload();drainMicrotasks()
ok(Object.keys(mark).length===50,'50 tiếng')
let cuoi=0;for(const [a,d] of Object.values(mark)){ok(a>=cuoi&&d>.1&&d<2.5,'khoảng tiếng');cuoi=a+d}
for(const [loai] of LinhThu.loai.entries())for(const v of ['nhac','roi','vuot','mung','an','ngu','chieu']){
 now+=9;phat=[];ok(ThuKeu.play({id:loai+1,loai,canh:1},v)===true&&phat.length===1,'phát '+loai+v)
}
phat=[];now+=9;ThuKeu.play({...c,canh:2},'an');ok(phat[0][2]<.9,'thú lớn giọng trầm')
phat=[];ThuKeu.play({...c,canh:2},'an');ok(!phat.length,'không chồng tiếng')
LS.meta.sound=false;now+=9;phat=[];ThuKeu.play(c,'nhac');ok(!phat.length,'tắt tiếng')
print('thu-keu OK')
