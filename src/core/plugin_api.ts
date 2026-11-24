/**
 * Plugin API interface for QuickKey extensibility.
 * Defines lifecycle hooks and third-party command provider contracts.
 */

import { CommandItem } from '../types';

export interface QuickKeyPlugin {
  id: string;
  name: string;
  version: string;
  author?: string;
  description?: string;
  init?: () => Promise<void> | void;
  provideCommands: (query: string) => Promise<CommandItem[]> | CommandItem[];
}

export class PluginRegistry {
  private static plugins: Map<string, QuickKeyPlugin> = new Map();

  static register(plugin: QuickKeyPlugin): void {
    this.plugins.set(plugin.id, plugin);
    if (plugin.init) {
      try {
        plugin.init();
      } catch (err) {
        console.error(`Plugin initialization failed for ${plugin.name}:`, err);
      }
    }
  }

  static unregister(pluginId: string): boolean {
    return this.plugins.delete(pluginId);
  }

  static async getPluginCommands(query: string): Promise<CommandItem[]> {
    const results: CommandItem[] = [];
    for (const plugin of this.plugins.values()) {
      try {
        const items = await plugin.provideCommands(query);
        if (Array.isArray(items)) {
          results.push(...items);
        }
      } catch (err) {
        console.warn(`Plugin '${plugin.name}' threw during provideCommands:`, err);
      }
    }
    return results;
  }
}
