// Display-only migration for saved Svoyak boards. Never change historical answer
// indices or prompts: resolve the original visual sequence to an opaque asset.
const normalize=(key:string)=>key.normalize("NFC").replace(/[\s\uFE0E\uFE0F]/gu,"");
const rows:readonly (readonly [string,string])[]=[
 ["🧱🐟","01.webp"],["🛋️🍍","03.webp"],["🐈🪓","legacy20-01.webp"],
 ["🦫🪒","04.webp"],["🛴🌍","legacy20-02.webp"],["🦭🦒","02.webp"],
 ["☂️🎂","legacy20-03.webp"],["🦜🔩","05.webp"],
 ...[
  "🐀👨‍🍳🍲","🚘⚡🕰️","⏰❄️🔁","🏡👁️📺","🛸⭕🖋️",
  "🐟🫧🌊","🪰➡️🐘","🐈💧","[∅]⇄[∅]","🔱✍️🌊",
  "📍🏰🕌","🏙️🌊➕🌊","🎫✈️LED","🗺️⛰️💧","💾",
 ].map((key,i)=>[key,`legacy20-local-${String(i+1).padStart(2,"0")}.webp`] as const),
];
const photos=new Map(rows.map(([key,file])=>[normalize(key),"hybrid/"+file]));

/** Unknown legacy keys never become a string of emoji in the TUSNYA UI. */
export function legacyVisualPhoto(visual?:string):string|undefined {
 return visual?photos.get(normalize(visual)):undefined;
}

/** Older payloads may still include the pictograms at the beginning of the prompt. */
export function tusnyaCluePrompt(prompt:string):string {
 const match=prompt.match(/^\s*((?:\p{Extended_Pictographic}[\uFE0E\uFE0F]?\s*){2,})(.+)$/u);
 return match&&legacyVisualPhoto(match[1])?match[2].trim():prompt;
}
export function legacyPromptPhoto(prompt:string):string|undefined {
 const match=prompt.match(/^\s*((?:\p{Extended_Pictographic}[\uFE0E\uFE0F]?\s*){2,})(.+)$/u);
 return match?legacyVisualPhoto(match[1]):undefined;
}
