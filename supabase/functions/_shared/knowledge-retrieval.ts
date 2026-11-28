// Small, deterministic lexical retrieval primitives for a future sourced knowledge store.
// This is not a web crawler or a substitute for source verification.
export type KnowledgeDocument = {
  id: string;
  title: string;
  text: string;
  sourceName: string;
  sourceUrl: string;
  publishedAt?: string | null;
  retrievedAt: string;
  language: string;
  license: string;
  tags?: string[];
};

export type KnowledgeHit = {
  document: KnowledgeDocument;
  score: number;
  matchedTerms: string[];
};

const STOP_WORDS = new Set(["the","and","for","with","that","this","from","have","как","что","это","для","или","при","над","под","его","её","они","она","оно","быть","весь","все"]);
function tokenize(value: string): string[] {
  return (value.toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu) || [])
    .filter((term) => term.length > 1 && !STOP_WORDS.has(term));
}

export function validateKnowledgeDocument(document: KnowledgeDocument): boolean {
  return Boolean(
    document.id?.trim() &&
    document.title?.trim() &&
    document.text?.trim() &&
    document.sourceName?.trim() &&
    /^https?:\/\//i.test(document.sourceUrl) &&
    document.retrievedAt && Number.isFinite(Date.parse(document.retrievedAt)) &&
    document.language?.trim() &&
    document.license?.trim()
  );
}

export function searchKnowledge(
  query: string,
  documents: KnowledgeDocument[],
  options: { language?: string; tags?: string[]; limit?: number } = {},
): KnowledgeHit[] {
  const terms = [...new Set(tokenize(query))];
  if (!terms.length) return [];
  const candidates = documents.filter((doc) =>
    validateKnowledgeDocument(doc) &&
    (!options.language || doc.language.toLowerCase() === options.language.toLowerCase()) &&
    (!options.tags?.length || options.tags.some((tag) => (doc.tags || []).includes(tag)))
  );
  const documentFrequency = new Map<string, number>();
  for (const term of terms) {
    documentFrequency.set(term, candidates.filter((doc) => tokenize(doc.title + " " + doc.text).includes(term)).length);
  }
  const hits: KnowledgeHit[] = [];
  for (const document of candidates) {
    const titleTokens = tokenize(document.title);
    const bodyTokens = tokenize(document.text);
    const matchedTerms: string[] = [];
    let score = 0;
    for (const term of terms) {
      const titleCount = titleTokens.filter((token) => token === term).length;
      const bodyCount = bodyTokens.filter((token) => token === term).length;
      if (titleCount || bodyCount) matchedTerms.push(term);
      const idf = Math.log(1 + (candidates.length - (documentFrequency.get(term) || 0) + 0.5) / ((documentFrequency.get(term) || 0) + 0.5));
      score += idf * (2.5 * titleCount + bodyCount) / (1 + 0.75 * Math.log(1 + bodyTokens.length / 100));
    }
    if (score > 0) hits.push({ document, score, matchedTerms });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, Math.max(1, Math.min(options.limit || 5, 20)));
}
