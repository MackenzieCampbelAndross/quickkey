import { describe, it, expect } from 'vitest';
import { SoundFX } from '../src/core/sound_effects';

describe('SoundFX', () => {
  it('allows enabling and disabling auditory feedback without throwing', () => {
    SoundFX.setEnabled(false);
    expect(() => SoundFX.playNavigate()).not.toThrow();
    expect(() => SoundFX.playExecute()).not.toThrow();

    SoundFX.setEnabled(true);
    expect(() => SoundFX.playNavigate()).not.toThrow();
  });
});
