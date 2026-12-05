import { describe, expect, it } from 'vitest';
import { generateDoubleSixDeck, getTileId, secureShuffleDeck, shuffleDeck } from './dominoDeck.js';

describe('deck shuffle', () => {
  it('keeps an explicit seed deterministic', () => {
    const deck = generateDoubleSixDeck();
    expect(shuffleDeck(deck, 42).map(getTileId)).toEqual(shuffleDeck(deck, 42).map(getTileId));
    expect(shuffleDeck(deck, 42).map(getTileId)).not.toEqual(shuffleDeck(deck, 43).map(getTileId));
  });

  it('secureShuffleDeck is a permutation of the double-six set', () => {
    const original = generateDoubleSixDeck().map(getTileId).sort();
    const shuffled = secureShuffleDeck(generateDoubleSixDeck()).map(getTileId).sort();
    expect(shuffled).toEqual(original);
  });
});
