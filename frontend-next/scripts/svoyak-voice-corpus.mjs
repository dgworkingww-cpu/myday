import { partyNarrationPrompts } from "../../supabase/functions/myday-svoyak/arena.ts";
import { localPartyGroups,localPartyFinal } from "../src/games/local-party.ts";

const intro="Ведущий включён. Следующий вопрос прочитаю вслух.";
const text=[intro,...partyNarrationPrompts(),...localPartyGroups.flatMap(g=>g.clues.map(q=>q.prompt)),localPartyFinal.prompt];
process.stdout.write(JSON.stringify([...new Set(text.map(s=>s.trim().replace(/\s+/gu," ")))].sort()));
