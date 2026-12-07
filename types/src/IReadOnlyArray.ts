import type { IAbstractValue } from './IAbstractValue.js';
import type { Value } from './values/Value.js';

/** A read-only collection of values indexed by a number */
export interface IReadOnlyArray<TValue extends IAbstractValue = Value> {
  /** number of items it can contain */
  readonly capacity: number;
  /** number of items contained */
  readonly length: number;
  /** @throws rangecheckerror */
  at: (index: number) => TValue;
}

/** Enumerate IReadOnlyArray values */
export function* enumIArrayValues<TValue extends IAbstractValue>(array: IReadOnlyArray<TValue>): Generator<TValue> {
  const { length } = array;
  for (let index = 0; index < length; ++index) {
    yield array.at(index);
  }
}
