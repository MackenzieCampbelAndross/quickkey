import { describe, it, expect } from 'vitest';
import { SecurityGuard } from '../src/core/security';

describe('SecurityGuard', () => {
  it('blocks dangerous subshell injections in terminal commands', () => {
    expect(SecurityGuard.validateTerminalCommand('echo $(whoami)').safe).toBe(false);
    expect(SecurityGuard.validateTerminalCommand('ping `hostname`').safe).toBe(false);
    expect(SecurityGuard.validateTerminalCommand('ipconfig /all').safe).toBe(true);
  });

  it('validates safe web URL schemes and blocks javascript: exploits', () => {
    expect(SecurityGuard.validateUrl('https://github.com')).toBe(true);
    expect(SecurityGuard.validateUrl('http://localhost:3000')).toBe(true);
    expect(SecurityGuard.validateUrl('javascript:alert(1)')).toBe(false);
    expect(SecurityGuard.validateUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
  });

  it('prevents path traversal attacks outside allowed roots', () => {
    const allowed = ['C:\\Users\\Default\\Projects', 'D:\\Projects'];
    expect(SecurityGuard.validateFilePath('D:\\Projects\\app\\index.ts', allowed)).toBe(true);
    expect(SecurityGuard.validateFilePath('D:\\Projects\\..\\Windows\\System32', allowed)).toBe(false);
    expect(SecurityGuard.validateFilePath('C:\\Windows\\System32\\cmd.exe', allowed)).toBe(false);
  });
});
