const setup=readFile('tests/road.js').split('const mids=')[0]
eval(setup+`
const p=check.P
s.sets[0].skills=[3]
s.sets[1].spell=0
s.sets[1].relic=true
for(const slot of [0,1]){
 if(s.set!==slot)action('preset')
 const other=JSON.stringify(s.sets[1-slot])
 const stats=p.stats()
 action('boss');action('editBoss:8')
 expect(s.set===slot,'no automatic swap')
 action('spell:1')
 action('close')
 const idle=JSON.stringify(p.build())
 for(let run=0;run<2;run++){
  action('fight')
  expect(check.duel&&JSON.stringify(check.duel.a)===idle,'fight and retry use idle gear')
  expect(p.stats()===stats,'same character stats')
  check.tick(.05)
  action('retreat');expect(check.duel,'ask before leaving');action('retreat')
  expect(s.set===slot&&JSON.stringify(p.build())===idle,'keep edits after retreat')
  expect(JSON.stringify(s.sets[1-slot])===other,'preserve inactive preset')
 }
}
print('shared idle OK')
}})()
`+'`)')
