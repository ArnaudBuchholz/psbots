import { it, expect } from 'vitest';
import { buildMockState } from './mockState.js';
import { toValue } from './toValue.js';

it('returns a state object', () => {
  expect(buildMockState()).not.toBeUndefined();
});

it('exposes the operands stack', () => {
  const state = buildMockState();
  state.operands.popush(0, toValue(1));
  expect(state.operands.at(0)).toStrictEqual(toValue(1));
});
