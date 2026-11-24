import { describe, it, expect } from 'vitest';
import { ClipboardService } from '../src/core/clipboard';

describe('ClipboardService', () => {
  it('handles clipboard operations gracefully in test environments', async () => {
    const success = await ClipboardService.copyText('test payload');
    expect(typeof success).toBe('boolean');
    const read = await ClipboardService.readText();
    expect(typeof read).toBe('string');
  });
});
