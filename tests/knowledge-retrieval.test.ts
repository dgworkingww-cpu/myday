function assertEquals(actual: unknown, expected: unknown) { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error("Expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual)); }
function assert(condition: boolean, message: string) { if (!condition) throw new Error(message); }
import { searchKnowledge, validateKnowledgeDocument, type KnowledgeDocument } from "../supabase/functions/_shared/knowledge-retrieval.ts";

const docs: KnowledgeDocument[] = [
 { id:"history-1", title:"History of radio astronomy", text:"Radio astronomy studies celestial objects using radio waves and telescopes.", sourceName:"Example Observatory", sourceUrl:"https://example.org/radio", retrievedAt:"2026-01-01T00:00:00Z", language:"en", license:"CC-BY-4.0", tags:["science"] },
 { id:"psych-1", title:"Human communication", text:"Communication uses language, context, gestures and shared meaning.", sourceName:"Example Institute", sourceUrl:"https://example.org/communication", retrievedAt:"2026-01-01T00:00:00Z", language:"en", license:"CC-BY-4.0", tags:["language"] },
];

Deno.test("knowledge retrieval ranks title matches and returns provenance", () => {
 const result = searchKnowledge("radio astronomy", docs);
 assertEquals(result[0].document.id, "history-1");
 assert(result[0].matchedTerms.includes("radio"), "matched terms should be exposed");
 assert(result[0].document.sourceUrl.startsWith("https://"), "source URL must be returned");
});

Deno.test("knowledge retrieval applies language and tag filters", () => {
 assertEquals(searchKnowledge("communication", docs, { tags:["science"] }).length, 0);
 assertEquals(searchKnowledge("communication", docs, { language:"en" }).length, 1);
});

Deno.test("invalid or empty query does not return documents", () => {
 assertEquals(searchKnowledge("the and что", docs).length, 0);
 assertEquals(validateKnowledgeDocument({ ...docs[0], sourceUrl:"javascript:alert(1)" }), false);
});
