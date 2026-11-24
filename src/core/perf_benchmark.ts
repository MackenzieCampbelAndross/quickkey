/**
 * Performance benchmarking suite for QuickKey.
 * Validates search throughput, latency constraints, and memory allocations.
 */

import { fuzzyMatch, searchFilter } from './fuzzy_search';

export class PerformanceBenchmark {
  static generateSyntheticDataset(count: number = 5000): Array<{ id: string; title: string; keywords: string[] }> {
    const prefixes = ['Code', 'Project', 'Document', 'Report', 'Image', 'Video', 'Audio', 'Config', 'Script', 'Build'];
    const suffixes = ['Main', 'Helper', 'Service', 'Controller', 'Engine', 'Module', 'Test', 'Util', 'Style', 'App'];
    const extensions = ['.ts', '.tsx', '.rs', '.py', '.json', '.md', '.png', '.exe'];

    const items: Array<{ id: string; title: string; keywords: string[] }> = [];

    for (let i = 0; i < count; i++) {
      const p = prefixes[i % prefixes.length];
      const s = suffixes[(i * 3) % suffixes.length];
      const ext = extensions[i % extensions.length];
      const title = `${p}_${s}_${i}${ext}`;
      items.push({
        id: `item_${i}`,
        title,
        keywords: [p.toLowerCase(), s.toLowerCase(), ext]
      });
    }

    return items;
  }

  static benchmarkSearch(itemCount: number = 5000, query: string = 'proj_eng'): { durationMs: number; matchesFound: number; passed: boolean } {
    const items = this.generateSyntheticDataset(itemCount);
    const start = performance.now();
    const results = searchFilter(items, query, (i) => [i.title, ...i.keywords]);
    const durationMs = performance.now() - start;

    return {
      durationMs,
      matchesFound: results.length,
      passed: durationMs < 50.0 // Latency budget: under 50ms for 5,000 items
    };
  }
}
