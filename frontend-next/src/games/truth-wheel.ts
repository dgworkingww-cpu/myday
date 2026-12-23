export type WheelKind = "truth" | "dare";

export function wheelSectors(truthAvailable:boolean,dareAvailable:boolean):WheelKind[] {
 if(!truthAvailable&&!dareAvailable)return [];
 if(!dareAvailable)return ["truth","truth","truth","truth"];
 if(!truthAvailable)return ["dare","dare","dare","dare"];
 return ["truth","dare","truth","dare"];
}

// Sector numbers advance clockwise from 12 o'clock. Rotation lands precisely
// at the center of the chosen segment, never near a neighbouring result.
export function wheelPick(sectors:WheelKind[], random:number) {
 if(!sectors.length)return null;
 const clamped=Number.isFinite(random)?Math.max(0,Math.min(.999999999,random)):0;
 const index=Math.min(sectors.length-1,Math.floor(clamped*sectors.length));
 const size=360/sectors.length;
 return {kind:sectors[index],index,rotation:4*360+360-(index+.5)*size};
}

export const WHEEL_DURATION=1350;
export const WHEEL_SETTLE=160;
