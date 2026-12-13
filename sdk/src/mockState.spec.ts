import { describe, it, expect } from 'vitest';
import { buildMockState } from './mockState.js';
import { toValue } from './toValue.js';

it('returns a state object', () => {
  expect(buildMockState()).not.toBeUndefined();
});

describe('operands stack', () => {
  it('popush(0)', () => {
    const state = buildMockState();
    state.operands.popush(0, toValue(1));
    expect(state.operands.at(0)).toStrictEqual(toValue(1));
  });

  it('popush(2)', () => {
    const state = buildMockState();
    state.operands.popush(0, toValue(1), toValue(2), toValue(3));
    state.operands.popush(2, toValue(4));
    expect(state.operands).toHaveLength(2);
    expect(state.operands.at(0)).toStrictEqual(toValue(4));
    expect(state.operands.at(1)).toStrictEqual(toValue(1));
  });
});

describe('dictionaries stack', () => {
  const dictionary = toValue({});

  it('fails on non dictionary', () => {
    const state = buildMockState();
    // @ts-expect-error -- dictionaries accept only dictionaries
    expect(() => state.dictionaries.popush(0, toValue(1))).toThrow(new Error('typeCheck'));
  });

  it('popush(0)', () => {
    const state = buildMockState();
    state.dictionaries.popush(0, toValue(dictionary));
    expect(state.dictionaries.at(0)).toStrictEqual(dictionary);
  });

  it('popush(2)', () => {
    const state = buildMockState();
    state.dictionaries.popush(0, dictionary, dictionary, dictionary);
    state.dictionaries.popush(2, dictionary);
    expect(state.dictionaries).toHaveLength(2);
    expect(state.dictionaries.at(0)).toStrictEqual(dictionary);
    expect(state.dictionaries.at(1)).toStrictEqual(dictionary);
  });
});
