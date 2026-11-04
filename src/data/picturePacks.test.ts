import { describe, expect, it } from 'vitest';
import { PICTURE_PACKS, buildRounds, ROUNDS_PER_GAME } from './picturePacks';

describe('picture pack data integrity', () => {
  it('every pack has enough unique items for a full game', () => {
    for (const pack of PICTURE_PACKS) {
      const uniqueAnswers = new Set(pack.items.map((i) => i.answer.toLowerCase()));
      expect(uniqueAnswers.size, `pack "${pack.id}" has duplicate answers`).toBe(pack.items.length);
      expect(pack.items.length, `pack "${pack.id}" is too small for a ${ROUNDS_PER_GAME}-round game`).toBeGreaterThanOrEqual(ROUNDS_PER_GAME);
    }
  });

  it('every item has a unique id and three distractors that never equal its answer', () => {
    for (const pack of PICTURE_PACKS) {
      const ids = new Set(pack.items.map((i) => i.id));
      expect(ids.size).toBe(pack.items.length);

      for (const item of pack.items) {
        expect(item.distractors).toHaveLength(3);
        expect(new Set(item.distractors).size).toBe(3);
        for (const d of item.distractors) {
          expect(d.toLowerCase()).not.toBe(item.answer.toLowerCase());
        }
      }
    }
  });
});

describe('buildRounds never repeats content', () => {
  const ITERATIONS = 50;

  it('produces unique pictures, answers and options in every shuffle', () => {
    for (const pack of PICTURE_PACKS) {
      for (let i = 0; i < ITERATIONS; i++) {
        const rounds = buildRounds(pack);

        expect(rounds.length).toBe(ROUNDS_PER_GAME);
        const ids = rounds.map((r) => r.item.id);
        const answers = rounds.map((r) => r.item.answer.toLowerCase());
        expect(new Set(ids).size).toBe(rounds.length);
        expect(new Set(answers).size).toBe(rounds.length);

        for (const round of rounds) {
          expect(round.options).toHaveLength(4);
          expect(new Set(round.options).size).toBe(4);
          expect(round.options.filter((o) => o === round.item.answer)).toHaveLength(1);
        }
      }
    }
  });
});
