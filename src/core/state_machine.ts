/**
 * Palette lifecycle Finite State Machine.
 * Enforces predictable transitions: IDLE <-> SEARCHING <-> CALCULATING <-> EXECUTING.
 */

export type PaletteState = 
  | 'IDLE'
  | 'SEARCHING'
  | 'CALCULATING'
  | 'EXECUTING'
  | 'SETTINGS'
  | 'CUSTOM_EDITOR';

export class PaletteStateMachine {
  private currentState: PaletteState = 'IDLE';
  private listeners: Array<(state: PaletteState) => void> = [];

  getState(): PaletteState {
    return this.currentState;
  }

  transition(next: PaletteState): boolean {
    const valid = this.isValidTransition(this.currentState, next);
    if (valid) {
      this.currentState = next;
      this.listeners.forEach(fn => fn(next));
      return true;
    }
    return false;
  }

  onStateChange(fn: (state: PaletteState) => void): () => void {
    this.listeners.push(fn);
    return () => {
      this.listeners = this.listeners.filter(l => l !== fn);
    };
  }

  private isValidTransition(from: PaletteState, to: PaletteState): boolean {
    if (from === to) return true;
    switch (from) {
      case 'IDLE':
        return ['SEARCHING', 'CALCULATING', 'SETTINGS', 'CUSTOM_EDITOR'].includes(to);
      case 'SEARCHING':
        return ['IDLE', 'CALCULATING', 'EXECUTING', 'SETTINGS', 'CUSTOM_EDITOR'].includes(to);
      case 'CALCULATING':
        return ['IDLE', 'SEARCHING', 'EXECUTING'].includes(to);
      case 'SETTINGS':
      case 'CUSTOM_EDITOR':
        return ['IDLE', 'SEARCHING'].includes(to);
      case 'EXECUTING':
        return ['IDLE', 'SEARCHING'].includes(to);
      default:
        return false;
    }
  }
}
