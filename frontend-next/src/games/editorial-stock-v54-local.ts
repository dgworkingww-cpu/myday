/** Exact V54 local-only Crocodile correction; age, stock mood and online banks unchanged. */
export const charadesV54Before="Забыл имя краша";
export const charadesV54After="Защемил молнией пах";
export function reviewV54Local<T>(game:string,mood:string,cards:readonly T[]):T[]{
 return game==='charades'&&mood==='spicy'?cards.map(c=>c===charadesV54Before?charadesV54After as T:c):[...cards];
}
