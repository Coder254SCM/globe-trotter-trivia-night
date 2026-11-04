// Belt-and-braces deduplication for failed questions fetched from the database.
// A unique constraint on failed_questions(user_id, question_id) prevents new
// duplicate rows, but rows written before the constraint — or two question rows
// carrying the same question text — must never reach the Ultimate Quiz twice.

export interface FailedQuestionRow {
  question_id: string | null;
  retry_count: number | null;
  questions: { text: string } | null;
}

const normalizeText = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const dedupeByKey = <T>(rows: T[], keyOf: (row: T) => string, prefer: (a: T, b: T) => T): T[] => {
  const map = new Map<string, T>();
  for (const row of rows) {
    const key = keyOf(row);
    const existing = map.get(key);
    map.set(key, existing ? prefer(existing, row) : row);
  }
  return Array.from(map.values());
};

/**
 * Remove duplicate failed questions, keyed first by question id and then by
 * normalized question text. When two rows collide, the one with the higher
 * retry_count is kept.
 */
export const dedupeFailedQuestionRows = <T extends FailedQuestionRow>(rows: T[]): T[] => {
  const withQuestions = rows.filter((row) => row.questions);
  const preferMoreRetries = (a: T, b: T) =>
    (b.retry_count ?? 0) > (a.retry_count ?? 0) ? b : a;

  const byId = dedupeByKey(withQuestions, (row) => row.question_id ?? '', preferMoreRetries);
  return dedupeByKey(byId, (row) => normalizeText(row.questions!.text), preferMoreRetries);
};
