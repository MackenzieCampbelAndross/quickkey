import { describe, it, expect } from 'vitest';
import { PaletteStateMachine } from '../src/core/state_machine';

describe('PaletteStateMachine', () => {
  it('manages valid state transitions and notifies listeners', () => {
    const fsm = new PaletteStateMachine();
    expect(fsm.getState()).toBe('IDLE');

    let observed = '';
    fsm.onStateChange((s) => {
      observed = s;
    });

    const success = fsm.transition('SEARCHING');
    expect(success).toBe(true);
    expect(fsm.getState()).toBe('SEARCHING');
    expect(observed).toBe('SEARCHING');
  });

  it('rejects disallowed state transitions', () => {
    const fsm = new PaletteStateMachine();
    fsm.transition('SETTINGS');
    const invalid = fsm.transition('CALCULATING');
    expect(invalid).toBe(false);
  });
});
