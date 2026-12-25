import test from'node:test';import assert from'node:assert/strict';import{auditContent}from'../scripts/content-audit-v2.mjs';
test('exact census combines Truth/Dare, excludes archive, separates roles, deduplicates symmetric Imposter key',()=>{
 const rows=[
 {id:'a',game:'truth',prompt:'Один вопрос?',scope:'ordinary',mood:'party',availability:'active',promptDigest:'x'},
 {id:'b',game:'dare',prompt:'Одно действие',scope:'ordinary',mood:'party',availability:'active',promptDigest:'y'},
 {id:'c',game:'truth',prompt:'Архив',scope:'ordinary',availability:'explicit-archive'},
 {id:'i',game:'imposter',prompt:'Кот / Пёс',payload:['Кот','Пёс'],scope:'ordinary',availability:'active'},
 {id:'j',game:'imposter',prompt:'Пёс / Кот',payload:{pair:['Пёс','Кот']},scope:'constructor',availability:'active'},
 ];
 const p=auditContent({version:44,rows,roleMediaModes:{spyPhotoLocations:{sceneCount:5,roleCount:50,cueCount:15}}},{active:[{id:'a',promptDigest:'x',decision:'pass'},{id:'b',promptDigest:'stale',decision:'pass'}]});
 assert.equal(p.games.length,20);assert.equal(p.totalActive,4);let z=p.games.find(g=>g.id==='truth');assert.equal(z.activeSelectorRows,2);assert.equal(z.reviewedStatus.pass,1);assert.equal(z.reviewedStatus.unreviewed,1);
 let i=p.games.find(g=>g.id==='imposter');assert.equal(i.uniqueNormalizedPrompts,2);assert.equal(i.identicalMechanicKeyExcess,1);
 assert.equal(p.games.find(g=>g.id==='spy').separateRoleMode.scenes,5);assert.equal(p.games.find(g=>g.id==='spy').activeSelectorRows,0);
});
test('high text overlap is a review lead, not deletion or auto-approval',()=>{
 const a={game:'truth',scope:'ordinary',availability:'active',mood:'party'};
 const rows=[{...a,id:'x',prompt:'Какой смешной пароль оставили на семейном ноутбуке вчера?'},{...a,id:'y',prompt:'Какой смешной пароль оставили на семейном ноутбуке утром?'}];
 const d=auditContent({version:44,rows});const z=d.games.find(g=>g.id==='truth');assert.equal(z.activeSelectorRows,2);assert.equal(z.reviewedStatus.unreviewed,2);assert.equal(z.nearDuplicateLeads,1);
});
