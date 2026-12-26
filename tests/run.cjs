// Chạy test bằng Node, giả lập shell JavaScriptCore (load, readFile, print).
// Dùng: node tests/run.cjs            chạy tất cả
//       node tests/run.cjs road hud   chạy vài test
const fs=require('fs'),path=require('path'),{spawnSync}=require('child_process')
const root=path.join(__dirname,'..')
if(process.argv[2]==='--one'){
 const vm=require('vm'),file=process.argv[3]
 globalThis.readFile=globalThis.read=(f,mode)=>mode==='binary'?new Uint8Array(fs.readFileSync(f)):fs.readFileSync(f,'utf8')
 globalThis.print=console.log
 globalThis.load=f=>vm.runInThisContext(readFile(f),{filename:f})
 globalThis.drainMicrotasks=()=>eval('%PerformMicrotaskCheckpoint()')
 for(const k of ['navigator','performance','crypto','localStorage'])delete globalThis[k]
 load(file)
}else{
 // scenarios và expansion là mảnh ghép của combat, progression. balance chạy lâu.
 const skip=/^(scenarios|expansion|balance|depth-balance|field-balance|map-balance)\.js$/
 const picked=process.argv.slice(2)
 const files=fs.readdirSync(__dirname).filter(f=>/\.(js|test\.cjs)$/.test(f)&&(picked.length?picked.includes(f.replace(/(\.test)?\.c?js$/,'')):!skip.test(f)))
 let failed=0
 for(const f of files){
  const args=f.endsWith('.cjs')?['tests/'+f]:['--allow-natives-syntax',__filename,'--one','tests/'+f]
  const r=spawnSync(process.execPath,args,{cwd:root,encoding:'utf8',timeout:60000})
  const ok=r.status===0
  if(!ok)failed++
  console.log((ok?'OK    ':'LỖI   ')+f+(ok?'':'\n'+(r.stderr.split('\n').find(l=>/Error/.test(l))||r.error||r.stderr.slice(0,300))))
 }
 console.log(files.length-failed+'/'+files.length+' đạt')
 process.exit(failed?1:0)
}
