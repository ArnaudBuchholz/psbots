import { describe, it, expect } from 'vitest';
import { buildMockState } from './mockState.js';
import { toValue } from './toValue.js';
import type { Value, DictionaryValue } from '@psbots/types';

it('returns a state object', () => {
  expect(buildMockState()).not.toBeUndefined();
});

function checkStack(member: 'dictionaries', ...values: [DictionaryValue, DictionaryValue, DictionaryValue]): void;
function checkStack(member: 'operands', ...values: [Value, Value, Value]): void;
function checkStack(member: 'operands' | 'dictionaries', ...values: [any, any, any]): void {
  const buildStack = () => {
    const state = buildMockState();
    return state[member];
  };

  it('exposes length (0)', () => {
    const stack = buildStack();
    expect(stack).toHaveLength(0)
  });

  it('exposes popush (0)', () => {
    const stack = buildStack();
    stack.popush(0, values[0]);
    expect(stack).toHaveLength(1)
    expect(stack.at(0)).toStrictEqual(toValue(1));
  });

  it('exposes popush (1)', () => {
    const stack = buildStack();
    stack.popush(0, values[0], values[1]);
    expect(stack).toHaveLength(2)
    stack.popush(1, values[2]);
    expect(stack).toHaveLength(2)
    expect(stack.at(0)).toStrictEqual(values[2]);
    expect(stack.at(1)).toStrictEqual(values[0]);
  });
}

describe('operands stack', () => {
  checkStack('operands', toValue(1), toValue(2), toValue(3));
});

describe('dictionaries stack', () => {
  const dictionary = toValue({});
  checkStack('dictionaries', dictionary, dictionary, dictionary);

  it('fails on non dictionary', () => {
    const state = buildMockState();
    // @ts-expect-error -- dictionaries accept only dictionaries
    expect(() => state.dictionaries.popush(0, toValue(1))).toThrow(new Error('typeCheck'));
  });
});
