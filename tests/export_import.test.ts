import { describe, it, expect } from 'vitest';
import { ExportImportService } from '../src/core/export_import';

describe('ExportImportService', () => {
  it('creates and serializes complete application backups', () => {
    const backup = ExportImportService.createBackup();
    expect(backup.version).toBe('1.0');
    expect(backup.settings).toBeDefined();

    const serialized = ExportImportService.serializeBackup();
    expect(typeof serialized).toBe('string');
    expect(serialized).toContain('quickkey');
  });

  it('restores backup safely from serialized JSON', () => {
    const backupStr = JSON.stringify({
      version: '1.0',
      exportedAt: Date.now(),
      settings: {
        theme: 'dark',
        maxResults: 12,
        globalShortcut: 'Ctrl+Space'
      },
      favorites: ['app_notepad'],
      customCommands: []
    });

    const success = ExportImportService.restoreBackup(backupStr);
    expect(success).toBe(true);
  });
});
