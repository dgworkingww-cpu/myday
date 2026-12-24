export const inviteGames=["svoyak","flag","sync","who","spy","imposter"] as const;
export type InviteGame=typeof inviteGames[number];
export type LobbyInvite={game:InviteGame;code:string};
export function parseLobbyInvite(value:unknown):LobbyInvite|undefined{
 if(typeof value!=="string")return;
 const match=/^join_(svoyak|flag|sync|who|spy|imposter)_([A-HJ-NP-Z2-9]{6})$/.exec(value);
 return match?{game:match[1] as InviteGame,code:match[2]}:undefined;
}
export function invitePayload(game:InviteGame,code:string):string|undefined{
 const value="join_"+game+"_"+code;
 return parseLobbyInvite(value)?value:undefined;
}
export function inviteLink(game:InviteGame,code:string):string|undefined{
 const payload=invitePayload(game,code);
 return payload?"https://t.me/TYSNYABOT?start="+payload:undefined;
}
export function inviteAppUrl(base:string,payload:string):string{
 const url=new URL(base);
 if(parseLobbyInvite(payload))url.searchParams.set("invite",payload);
 return url.href;
}

// Unified lobby invitation is deliberately distinct from a single-game invite.
export function parseHubStart(value:unknown):{role:"player"|"observer";code:string}|undefined{
 if(typeof value!=="string")return;const m=/^hub_(player|observer)_([A-HJ-NP-Z2-9]{6})$/.exec(value);return m?{role:m[1] as "player"|"observer",code:m[2]}:undefined;
}
export function hubStartUrl(base:string,payload?:string){const url=new URL("hub.html",base);url.searchParams.set("v","hub1");if(payload&&parseHubStart(payload))url.searchParams.set("hub",payload);return url.href;}
