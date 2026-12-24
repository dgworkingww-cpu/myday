/** Exact attribution requested by this Wikimedia Commons author (CC BY-SA 4.0).
 * Display-only; never modifies stored online round data or historical asset metadata. */
export function captionPhotoAttribution(photo:{id:string;credit:string;source:string;author:string;license:string}):string{
 return photo.id==="caption-photo-v26-pumpkin"&&photo.author==="Freak-Line-Community"&&photo.source==="https://commons.wikimedia.org/wiki/File:K%C3%BCrbisausstellung_Weiterstadt.jpg"&&photo.license==="https://creativecommons.org/licenses/by-sa/4.0"
  ?"© Freak-Line-Community / Wikimedia Commons / CC BY-SA 4.0 · "+photo.credit:photo.credit;
}
