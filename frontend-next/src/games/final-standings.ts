/** Display only: preserve the roster and score assignments. No game state is changed. */
export function finalStandings(names:readonly string[],scores:readonly number[]){
 const rows=names.map((name,seat)=>({name,seat,score:scores[seat]??0}));
 const highest=Math.max(0,...rows.map(row=>row.score));
 const leaders=rows.filter(row=>highest>0&&row.score===highest);
 const subtitle=highest===0?"Без набранных баллов":leaders.length===1?"Один победитель":`Ничья · ${leaders.length} ${leaders.length===2||leaders.length===3||leaders.length===4?"лидера":"лидеров"}`;
 return {highest,subtitle,rows:rows.map(row=>({...row,leading:highest>0&&row.score===highest,rank:highest>0?1+rows.filter(other=>other.score>row.score).length:null}))};
}
