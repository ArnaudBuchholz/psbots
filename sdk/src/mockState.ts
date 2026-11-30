import { vi } from 'vitest';
import type { IState, Value } from '@psbots/types';

export function buildMockState(): IState {
  const _operands: Value[] = [];
  return {
    operands: {
      at: vi.fn((index: number) => {
        return _operands[index];
      }),
      popush: vi.fn((count: number, ...values: Value[]) => {
        while (count--) { _operands.pop(); };
        _operands.push(...values);
      })
    }
  } as unknown as IState;
}
