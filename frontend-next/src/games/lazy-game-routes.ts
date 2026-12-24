import {lazy} from "react";
// Route boundaries are shared by catalog and evening so game families are
// not loaded before selection. Successful modules are reused for later rounds.
export const Games=lazy(()=>import("./Games"));
export const PartyGames=lazy(()=>import("./PartyGames"));
export const FreshGames=lazy(()=>import("./FreshGames"));
export const TrendingGames=lazy(()=>import("./TrendingGames"));
export const NewPartyGames=lazy(()=>import("./NewPartyGames"));
export const PartyOnline=lazy(()=>import("./PartyOnline"));
export const EveningHub=lazy(()=>import("./EveningHub"));
