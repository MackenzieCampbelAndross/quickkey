import { describe, it, expect } from 'vitest';
import { AccessibilityManager } from '../src/core/accessibility';

describe('AccessibilityManager', () => {
  it('safely handles announcement calls in headless/DOM environments without throwing', () => {
    expect(() => AccessibilityManager.announce('QuickKey palette active')).not.toThrow();
  });
});
