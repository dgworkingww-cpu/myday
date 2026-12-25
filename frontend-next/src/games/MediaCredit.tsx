/** Visible only when the caller exposes the judged answer. Source text stays exact. */
export default function MediaCredit({credit,source,license}:{credit:string;source?:string;license?:string}){
 return <p className="game-note sv-media-credit"><span>{credit}</span>{(source||license)&&<span className="sv-media-credit-links">{source&&<a href={source} target="_blank" rel="noreferrer">Источник</a>}{license&&<a href={license} target="_blank" rel="noreferrer">Лицензия</a>}</span>}</p>;
}
