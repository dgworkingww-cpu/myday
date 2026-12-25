import type {CaptionScene} from "./caption-visual-data.ts";
/** Caption8 exact independently approved party-only correction. The actual photo, credit, source, and other prompt siblings are unchanged. */
export function captionSceneV8(scene:CaptionScene):CaptionScene {return scene.id==="caption-photo-v21-mayonnaise"&&scene.prompts.party==="Как назвать этот десерт в меню дорогого ресторана?"?{...scene,prompts:{...scene.prompts,party:"Придумай тост, который эти двое скажут, если аппарат заработает."}}:scene;}
