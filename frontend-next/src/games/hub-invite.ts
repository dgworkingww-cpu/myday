// Isolated hub links. Add this payload parser to the bot /start and Mini App
// entry during integration; existing game invite formats stay unchanged.
export type HubInvite={code:string;role:"player"|"observer"};
export const validHubCode=/^[A-HJ-NP-Z2-9]{6}$/;
export function parseHubInvite(value:unknown):HubInvite|undefined{
 if(typeof value!=="string")return;
 const match=/^hub_(player|observer)_([A-HJ-NP-Z2-9]{6})$/.exec(value);
 if(!match)return;
 return{role:match[1] as HubInvite["role"],code:match[2]};
}
export function hubInvitePayload(invite:HubInvite){if(!validHubCode.test(invite.code)||!["player","observer"].includes(invite.role))throw Error("invalid hub invitation");return "hub_"+invite.role+"_"+invite.code;}
export function hubTelegramLink(invite:HubInvite){return "https://t.me/TYSNYABOT?start="+encodeURIComponent(hubInvitePayload(invite));}
export function hubWebAppUrl(base:string,payload:string){if(!parseHubInvite(payload))return base;const url=new URL(base);url.searchParams.delete("invite");url.searchParams.set("hub",payload);return url.toString();}
