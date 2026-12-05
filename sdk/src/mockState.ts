import { vi } from 'vitest';
import type { IState, Value } from '@psbots/types';

export function buildMockState(): IState {
  const _operands: Value[] = [];
  return {
    operands: {
      get length() {
        return _operands.length
      },
      at: vi.fn((index: number) => {
        return _operands[index];
      }),
      popush: vi.fn((count: number, ...values: Value[]) => {
        while (count--) { _operands.shift(); };
        _operands.unshift(...values.reverse());
      })
    }
  } as unknown as IState;
}
