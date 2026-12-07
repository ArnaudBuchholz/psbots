import type { IAbstractValue } from './IAbstractValue.js';
import type { IReadOnlyArray } from './IReadOnlyArray.js';
import type { Value } from './values/Value.js';

export interface IStack<TValue extends IAbstractValue = Value> extends IReadOnlyArray<TValue> {
  /**
   * Atomic swap of two elements
   * @throws rangecheckerror
   */
  swap: (indexA: number, indexB: number) => void;
  /** Atomic pop then push to reduce memory fragmentation */
  popush: (count: number, ...values: TValue[]) => void;
}
