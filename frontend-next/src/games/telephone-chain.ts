export type Point={x:number;y:number};
export type Stroke=Point[];
export type ChainItem={kind:"text";text:string}|{kind:"draw";strokes:Stroke[]}|{kind:"pass";expected:"text"|"draw"};
export const inputFor=(seat:number):"draw"|"text"=>seat%2===0?"draw":"text";
export const cleanText=(text:string)=>text.trim().slice(0,240);
export const constrainPoint=(x:number,y:number):Point=>({x:Math.min(300,Math.max(0,x)),y:Math.min(220,Math.max(0,y))});
export function appendTelephone(chain:ChainItem[],item:ChainItem,players:number):ChainItem[]{
 const seat=chain.length-1,expected=inputFor(seat);
 if(seat>=players||seat<0|| (item.kind==="pass" ? item.expected!==expected:item.kind!==expected))return chain;
 if(item.kind==="text"){const text=cleanText(item.text);if(!text)return chain;return [...chain,{kind:"text",text}];}
 if(item.kind==="draw"){
  const strokes=item.strokes.slice(0,120).filter(s=>s.length>0).map(s=>s.slice(0,600).map(p=>constrainPoint(p.x,p.y)));
  return strokes.length?[...chain,{kind:"draw",strokes}]:chain;
 }
 return [...chain,item];
}
