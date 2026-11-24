import { describe, it, expect, beforeEach } from 'vitest';
import { CommandItem } from '../src/types';
import { searchFilter } from '../src/core/fuzzy_search';
import { Calculator } from '../src/core/calculator';
import { RankingEngine } from '../src/core/ranking';
import { StorageService } from '../src/core/storage';
import { AppDiscoveryEngine } from '../src/core/app_discovery';
import { CustomCommandService } from '../src/core/custom_commands';
import { ExportImportService } from '../src/core/export_import';
import { HistoryManager } from '../src/core/history_manager';
import { ThemeManager } from '../src/core/theme_manager';
import { SecurityGuard } from '../src/core/security';

describe('QuickKey End-to-End Palette Integration', () => {
  beforeEach(() => {
    HistoryManager.clearHistory();
  });

  it('aggregates built-in apps, custom commands, and system commands into unified command registry', async () => {
    const builtinApps = AppDiscoveryEngine.getBuiltInApps();
    expect(builtinApps.length).toBeGreaterThan(5);

    const appCommandItems = AppDiscoveryEngine.toCommandItems(builtinApps);
    expect(appCommandItems.length).toBe(builtinApps.length);
    expect(appCommandItems[0].category).toBe('application');

    const customSvc = new CustomCommandService();
    const testCustomCmd = customSvc.add({
      name: 'Dev Server',
      trigger: 'dev',
      category: 'url',
      payload: 'http://localhost:3000'
    });
    expect(testCustomCmd.id).toBeDefined();

    const customItems = customSvc.toCommandItems();
    expect(customItems.length).toBeGreaterThanOrEqual(1);

    const unifiedCatalog: CommandItem[] = [...appCommandItems, ...customItems];
    expect(unifiedCatalog.length).toBe(appCommandItems.length + customItems.length);
  });

  it('performs end-to-end search query matching and ranks results dynamically', () => {
    const items: CommandItem[] = [
      {
        id: 'cmd_1',
        title: 'Calculator',
        subtitle: 'Windows Calculator',
        category: 'application',
        keywords: ['calc', 'math'],
        action: () => {}
      },
      {
        id: 'cmd_2',
        title: 'Calendar',
        subtitle: 'View events',
        category: 'application',
        keywords: ['date', 'schedule'],
        action: () => {}
      },
      {
        id: 'cmd_3',
        title: 'Call Support',
        subtitle: 'Contact helpline',
        category: 'action',
        keywords: ['phone', 'help'],
        action: () => {}
      }
    ];

    const results = searchFilter(items, 'calc', (item) => [item.title, item.subtitle || '', ...(item.keywords || [])]);
    expect(results.length).toBeGreaterThanOrEqual(1);
    expect(results[0].item.id).toBe('cmd_1');

    // Simulate usage increment
    StorageService.recordUsage('cmd_1');
    const metrics = StorageService.getUsageMetrics();
    expect(metrics['cmd_1'].count).toBe(1);

    // Verify ranking multiplier favors used items
    const usedItem: CommandItem = {
      ...items[0],
      usageCount: metrics['cmd_1'].count,
      lastUsed: metrics['cmd_1'].lastUsed
    };
    const multiplier = RankingEngine.computeMultiplier(usedItem);
    expect(multiplier).toBeGreaterThan(1.0);
  });

  it('seamlessly evaluates mathematical expressions on query input', () => {
    const query = '25 * 4 + sqrt(144) - 2^3';
    const calcResult = Calculator.evaluate(query);
    expect(calcResult).not.toBeNull();
    // 25 * 4 = 100, sqrt(144) = 12, 2^3 = 8 -> 100 + 12 - 8 = 104
    expect(calcResult?.formatted).toBe('104');
  });

  it('validates security boundaries across commands and URLs', () => {
    const validUrl = 'https://github.com/MackenzieCampbelAndross/quickkey';
    const invalidUrl = 'javascript:alert(document.cookie)';
    expect(SecurityGuard.validateUrl(validUrl)).toBe(true);
    expect(SecurityGuard.validateUrl(invalidUrl)).toBe(false);

    const safeCmd = 'npm run build';
    const dangerousSubshellCmd = 'cat $(pwd)/secret.txt';
    expect(SecurityGuard.validateTerminalCommand(safeCmd).safe).toBe(true);
    expect(SecurityGuard.validateTerminalCommand(dangerousSubshellCmd).safe).toBe(false);
  });

  it('manages theme configuration and exports/imports complete state safely', () => {
    const currentTheme = ThemeManager.getEffectiveTheme('system');
    expect(['dark', 'light']).toContain(currentTheme);

    const backupJson = ExportImportService.serializeBackup();
    expect(backupJson).toContain('quickkey');

    const restoreSuccess = ExportImportService.restoreBackup(backupJson);
    expect(restoreSuccess).toBe(true);
  });
});
