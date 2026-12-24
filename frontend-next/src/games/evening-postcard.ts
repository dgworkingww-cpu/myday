import {EVENING_POSTCARD_TITLE,postcardLabels,type EveningPostcard} from './evening-report';
// Canvas contains only fixed artwork and the explicit numeric export model.
// This is not a screenshot of the report; local names cannot leak into pixels.
export async function makeEveningPostcard(card:EveningPostcard):Promise<Blob>{
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;
 const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas unavailable');
 const gradient=ctx.createLinearGradient(0,0,1080,1350);gradient.addColorStop(0,'#742b39');gradient.addColorStop(.42,'#451b2b');gradient.addColorStop(1,'#21121f');ctx.fillStyle=gradient;ctx.fillRect(0,0,1080,1350);
 const glow=ctx.createRadialGradient(970,190,20,900,230,680);glow.addColorStop(0,'rgba(255,157,83,.68)');glow.addColorStop(.45,'rgba(209,69,55,.24)');glow.addColorStop(1,'rgba(255,157,83,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,1080,1350);
 // Theatrical beam accents: warm, sparse, and behind all type.
 ctx.save();ctx.translate(1045,330);ctx.rotate(-.27);const beam=ctx.createLinearGradient(-24,0,24,0);beam.addColorStop(0,'rgba(255,188,111,0)');beam.addColorStop(.5,'rgba(255,188,111,.23)');beam.addColorStop(1,'rgba(255,188,111,0)');ctx.fillStyle=beam;ctx.fillRect(-24,-430,48,850);ctx.restore();
 ctx.lineWidth=2;ctx.strokeStyle='#ffb36b70';ctx.beginPath();ctx.moveTo(76,80);ctx.lineTo(76,124);ctx.lineTo(100,124);ctx.stroke();
 ctx.textAlign='left';ctx.fillStyle='#ffcb95';ctx.font='700 36px system-ui, sans-serif';ctx.fillText('ТУСНЯ / ВЕСЬ ВЕЧЕР',100,114);
 ctx.fillStyle='#fff4e8';ctx.font='800 95px system-ui, sans-serif';ctx.fillText(EVENING_POSTCARD_TITLE,76,247);ctx.fillStyle='#ffae68';ctx.fillRect(76,286,126,9);
 // An asymmetrical hero stage, not a four-tile dashboard.
 ctx.fillStyle='#361a2a';ctx.strokeStyle='#b26d66';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(76,342,928,438,40);ctx.fill();ctx.stroke();
 ctx.save();ctx.beginPath();ctx.roundRect(76,342,928,438,40);ctx.clip();
 const stage=ctx.createRadialGradient(230,460,20,240,490,580);stage.addColorStop(0,'rgba(255,140,66,.30)');stage.addColorStop(1,'rgba(255,140,66,0)');ctx.fillStyle=stage;ctx.fillRect(76,342,928,438);
 // Fine orbit rings and small spotlights make the right-hand score feel like a stage disc.
 ctx.strokeStyle='#ffb36b38';ctx.lineWidth=2;for(const radius of [108,144,180,216]){ctx.beginPath();ctx.ellipse(812,563,radius,radius*.84,-.22,0,Math.PI*2);ctx.stroke();}
 ctx.strokeStyle='#ffb36b99';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(812,563,172,140,-.22,-.7,.1);ctx.stroke();ctx.beginPath();ctx.ellipse(812,563,204,170,-.22,2.7,3.8);ctx.stroke();
 for(const [x,y,r] of [[944,451,4],[682,703,3],[610,491,3],[981,641,4],[755,405,3]]){ctx.beginPath();ctx.fillStyle='#ffc78d';ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();}
 ctx.restore();
 const [played,players,minutes,skipped]=postcardLabels(card);
 const score=ctx.createLinearGradient(0,385,0,651);score.addColorStop(0,'#fff2d6');score.addColorStop(.54,'#ffc177');score.addColorStop(1,'#ff9348');ctx.fillStyle=score;ctx.font='800 252px system-ui, sans-serif';ctx.fillText(played.value,112,625);ctx.fillStyle='#fff4e8';ctx.font='700 42px system-ui, sans-serif';ctx.fillText(played.label,118,704);
 ctx.textAlign='center';ctx.fillStyle='#ffce9d';ctx.font='800 116px system-ui, sans-serif';ctx.fillText(players.value,812,574);ctx.fillStyle='#fff4e8';ctx.font='600 33px system-ui, sans-serif';ctx.fillText(players.label,812,634);ctx.textAlign='left';
 // Secondary facts share one quiet score strip, with a single separator.
 ctx.strokeStyle='#a96165';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(76,833);ctx.lineTo(1004,833);ctx.moveTo(548,854);ctx.lineTo(548,1009);ctx.moveTo(76,1031);ctx.lineTo(1004,1031);ctx.stroke();
 ctx.fillStyle='#ffb36b';ctx.font='800 108px system-ui, sans-serif';ctx.fillText(minutes.value,76,955);ctx.fillStyle='#fff4e8';ctx.font='600 33px system-ui, sans-serif';ctx.fillText(minutes.label,76,1008);
 ctx.fillStyle='#ffb36b';ctx.font='800 108px system-ui, sans-serif';ctx.fillText(skipped.value,584,955);ctx.fillStyle='#fff4e8';ctx.font='600 33px system-ui, sans-serif';ctx.fillText(skipped.label,584,1008);
 ctx.fillStyle='#ffd2af';ctx.font='500 33px system-ui, sans-serif';ctx.fillText('Результаты отмечены компанией.',76,1094);
 ctx.fillStyle='#fff4e8';ctx.font='700 44px system-ui, sans-serif';ctx.fillText('До следующего вечера!',76,1180);
 ctx.fillStyle='#ffb36b';ctx.font='700 24px system-ui, sans-serif';ctx.fillText('Без имён и личных ответов',76,1284);
 return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('PNG unavailable')),'image/png'));
}
