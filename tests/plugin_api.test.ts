import { describe, it, expect } from 'vitest';
import { PluginRegistry, QuickKeyPlugin } from '../src/core/plugin_api';

describe('PluginRegistry', () => {
  it('registers and retrieves commands from third-party plugins', async () => {
    let initialized = false;

    const testPlugin: QuickKeyPlugin = {
      id: 'sample_weather_plugin',
      name: 'Sample Weather',
      version: '1.0.0',
      init: () => {
        initialized = true;
      },
      provideCommands: (query) => {
        if (query.includes('weather')) {
          return [
            {
              id: 'weather_report',
              title: 'Current Weather: 22°C Clear',
              category: 'action',
              action: () => {}
            }
          ];
        }
        return [];
      }
    };

    PluginRegistry.register(testPlugin);
    expect(initialized).toBe(true);

    const matches = await PluginRegistry.getPluginCommands('check weather');
    expect(matches.length).toBe(1);
    expect(matches[0].title).toContain('22°C');

    PluginRegistry.unregister(testPlugin.id);
  });
});
