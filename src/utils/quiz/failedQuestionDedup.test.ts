import { describe, expect, it } from 'vitest';
import { dedupeFailedQuestionRows, FailedQuestionRow } from './failedQuestionDedup';

const row = (id: string, text: string, retry = 0): FailedQuestionRow => ({
  question_id: id,
  retry_count: retry,
  questions: { text },
});

describe('dedupeFailedQuestionRows', () => {
  it('drops rows whose question id is already present, keeping the higher retry_count', () => {
    const rows = [row('q1', 'What is the capital of Kenya?', 0), row('q1', 'What is the capital of Kenya?', 3)];
    const result = dedupeFailedQuestionRows(rows);
    expect(result).toHaveLength(1);
    expect(result[0].retry_count).toBe(3);
  });

  it('collapses two different question rows that carry the same text', () => {
    const rows = [
      row('q1', 'What is the capital of Kenya?'),
      row('q2', 'What is the capital of Kenya?'),
      row('q3', 'What is the capital of Japan?'),
    ];
    const result = dedupeFailedQuestionRows(rows);
    expect(result).toHaveLength(2);
  });

  it('ignores punctuation, case and spacing when comparing texts', () => {
    const rows = [row('q1', 'What is the capital of Kenya?'), row('q2', 'what  is the capital of KENYA?!')];
    expect(dedupeFailedQuestionRows(rows)).toHaveLength(1);
  });

  it('keeps genuinely different questions and drops rows without question data', () => {
    const rows = [
      row('q1', 'What is the capital of Kenya?'),
      row('q2', 'Which continent is Egypt in?'),
      { question_id: 'q3', retry_count: 0, questions: null },
    ];
    const result = dedupeFailedQuestionRows(rows);
    expect(result).toHaveLength(2);
    expect(result.map((r) => r.question_id).sort()).toEqual(['q1', 'q2']);
  });
});
