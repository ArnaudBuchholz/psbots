import { vi } from 'vitest';
import type { DictionaryValue, IAbstractValue, IStack, IState, Value } from '@psbots/types';

const error = (name: string): never => {
  throw new Error(name);
};

const safeAt = <TValue extends IAbstractValue = Value>(values: TValue[], index: number) =>
  values[index] ?? error('rangecheckerror');

const toStack = <TValue extends IAbstractValue = Value>(
  storage: TValue[],
  predicate: (value: IAbstractValue) => TValue = (value) => value as TValue
): IStack<TValue> => ({
  get length() {
    return storage.length;
  },
  get capacity() {
    return Number.MAX_SAFE_INTEGER;
  },
  at: vi.fn((index: number) => safeAt(storage, index)),
  popush: vi.fn((count: number, ...values: TValue[]) => {
    while (count--) {
      storage.shift();
    }
    storage.unshift(...values.map<TValue>((value) => predicate(value)).toReversed());
  }),
  swap: vi.fn((indexA: number, indexB: number) => {
    const valueB = safeAt(storage, indexB);
    storage[indexB] = safeAt(storage, indexA);
    storage[indexA] = valueB;
  })
});

export function buildMockState(): IState {
  const _operands: Value[] = [];
  const _dictionaries: DictionaryValue[] = [];
  return {
    idle: true,
    operands: toStack(_operands),
    dictionaries: toStack<DictionaryValue>(_dictionaries, (value) =>
      value.type === 'dictionary' ? (value as DictionaryValue) : error('typeCheck')
    )
  } as IState;
}
