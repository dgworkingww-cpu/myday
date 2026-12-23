declare global {
 interface Window { TUSNYA_APP?: boolean; }
}
export const isTusnya=()=>typeof window!=="undefined"&&window.TUSNYA_APP===true;
export const gameBrand=()=>isTusnya()?"ТУСНЯ":"MyDay";
export const gameBot=()=>isTusnya()?"TYSNYABOT":"MYDAY20_BOT";
export const gameKey=(key:string)=>isTusnya()?"tusnya:"+key:key;
export const inviteText=(code:string)=>isTusnya()
 ?`Свояк в ТУСНЕ: https://t.me/${gameBot()}\nОткрой ТУСНЮ → Свояк → Онлайн. Код комнаты: ${code}`
 :`Свояк в MyDay: https://t.me/MYDAY20_BOT\nОткрой MyDay → Игры → Свояк → Онлайн. Код комнаты: ${code}`;
export function tusnyaOnlineKey(userId?:number){return "tusnya:svoyak-online:"+(userId ? "user:"+userId : "preview");}
