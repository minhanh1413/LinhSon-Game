const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8'),code=read('../hdt/scene.js')+read('extra.js'),{sets,draw}=new Function(code+';return {sets,draw}')()
const data=[],warn=[],dirs=['hdt','nga','ma']
for(let [b,d] of dirs.entries()){
 let src={},flags={},used=new Set
 for(let f of fs.readdirSync(d).filter(f=>f.endsWith('.webp'))){
 let id=f.slice(0,-5);src[id]=fs.readFileSync(d+'/'+f).toString('base64')
 if(b)flags[id]=JSON.parse(read(d+'/'+id+'.json')).map(([l,t,r,z])=>Math.min(l,t,511-r,511-z)<12)
 }
 for(let [i,[,,ms,ext=0]] of sets[b].entries())for(let t=0;t<ms+ext;t+=5)for(let [n,k] of draw(b,i,t)){
 if(!src[n]&&n!=='hero'||!(k>=0&&k<16))throw Error(n);used.add(n)}
 console.log(d,used.size);data.push(src);warn.push(flags)
}
let html=read('../hdt/shell.html').replaceAll('Hươu Đường Tăng','Tam Đại Kỳ Nhân').replace('BẢN DUYỆT 01','BẢN DUYỆT 02').replace('<canvas','<section id="boss"></section><br><canvas').replace('/*SCENE*/',code.replace('const acts','let acts')).replace('/*DATA*/','{}').replace('of scene(i,t,fx)','of draw(bossId,i,t,fx)').replace(/ \$\('p'\).innerText=.*/, ` $('p').innerText=draw(bossId,i,t,fx).filter(([n,f])=>warnings[bossId][n]?.[f]).map(([n,f])=>'Sát mép · '+n+' / '+f).join('   ')`).replace('acts.forEach','function buttons(){$("nav").replaceChildren();acts.forEach').replace("append(b)})","append(b)})}").replace('i=(i+1)%acts.length','{i=(i+1)%acts.length;if(!i)choose((bossId+1)%3)}').replace(/Promise.all.*/, `
let bossId=0,version=0
const sheets=${JSON.stringify(data)},warnings=${JSON.stringify(warn)}
names.forEach((n,j)=>{let el=document.createElement('button');el.textContent=n;el.onclick=()=>{loop=false;$('#loop').textContent='Phát liên tục';run(true);choose(j)};$('#boss').append(el)})
async function choose(j){
 let v=++version;bossId=j;ready=false;i=t=0;acts=sets[j];buttons()
 Array.from($('#boss').children).forEach((el,k)=>el.classList.toggle('on',k===j))
 $('output').value='Đang tải…'
 for(let key in pics)delete pics[key]
 try{await Promise.all(Object.entries({...sheets[j],hero:sheets[0].hero,bg:sheets[0].bg}).map(([k,s])=>{let im=pics[k]=new Image;im.src='data:image/webp;base64,'+s;return im.decode()}))
 if(v===version){ready=true;t=0;paint()}}catch{if(v===version)$('output').value='Không tải được hình'}
}
choose(0);requestAnimationFrame(tick)`).replace('if(playing)','if(playing&&ready)')
new Function(html.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('../Tam-Dai-Ky-Nhan-v2.html',html)
