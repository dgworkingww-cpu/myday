/** Canonical unordered catalog pair; assignment of the secret role is never stored. */
export function quickPairKey(pair:readonly [string,string]):string{
 return pair.map(word=>word.normalize("NFKC").toLocaleLowerCase("ru").replace(/ё/g,"е").replace(/[^\p{L}\p{N}]+/gu," ").trim()).sort().map(word=>`${word.length} ${word}`).join(" | ");
}
