import {createContext,useContext,useMemo,useState,type Dispatch,type SetStateAction,type ReactNode} from "react";
// Evening consent is attached to one specific roster. Descendant game setup
// receives it as immutable state; normal games use their original editable state.
const EveningRosterContext=createContext<readonly string[]|null>(null);
export function EveningRosterProvider({roster,children}:{roster:readonly string[];children:ReactNode}){
 return <EveningRosterContext.Provider value={roster}>{children}</EveningRosterContext.Provider>;
}
export function useEveningRoster(){return useContext(EveningRosterContext);}
export function useRosterState(initial:()=>string[]):[string[],Dispatch<SetStateAction<string[]>>]{
 const roster=useEveningRoster(),[normal,setNormal]=useState(initial);
 const locked=useMemo(()=>roster?Object.freeze([...roster]) as unknown as string[]:null,[roster]);
 // Ignore every child setter, including direct handler calls and functional
 // updaters; the actual participant model never changes during the evening.
 return [locked??normal,roster?()=>{}:setNormal];
}
