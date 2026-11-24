/**
 * Configuration backup, export, and import service for QuickKey.
 * Enables zero-loss migration of user settings, custom workflows, and favorites.
 */

import { AppSettings, CustomCommand } from '../types';
import { StorageService } from './storage';

export interface QuickKeyBackup {
  app: string;
  version: string;
  exportedAt: number;
  settings: AppSettings;
  favorites: string[];
  customCommands: CustomCommand[];
}

export class ExportImportService {
  static createBackup(): QuickKeyBackup {
    return {
      app: 'quickkey',
      version: '1.0',
      exportedAt: Date.now(),
      settings: StorageService.getSettings(),
      favorites: StorageService.getFavorites(),
      customCommands: StorageService.getCustomCommands()
    };
  }

  static serializeBackup(): string {
    return JSON.stringify(this.createBackup(), null, 2);
  }

  static restoreBackup(jsonString: string): boolean {
    try {
      const data: QuickKeyBackup = JSON.parse(jsonString);
      if (!data || !data.settings) return false;

      StorageService.saveSettings(data.settings);
      if (Array.isArray(data.customCommands)) {
        StorageService.saveCustomCommands(data.customCommands);
      }
      if (Array.isArray(data.favorites) && typeof localStorage !== 'undefined') {
        localStorage.setItem('quickkey_favorites_v1', JSON.stringify(data.favorites));
      }
      return true;
    } catch {
      return false;
    }
  }
}
