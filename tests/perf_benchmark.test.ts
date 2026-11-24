import { describe, it, expect } from 'vitest';
import { PerformanceBenchmark } from '../src/core/perf_benchmark';

describe('PerformanceBenchmark', () => {
  it('generates consistent synthetic datasets', () => {
    const dataset = PerformanceBenchmark.generateSyntheticDataset(500);
    expect(dataset.length).toBe(500);
    expect(dataset[0].title).toBeDefined();
  });

  it('completes fuzzy search over 5,000 items well within 50ms budget', () => {
    const res = PerformanceBenchmark.benchmarkSearch(5000, 'Code_Main');
    expect(res.passed).toBe(true);
    expect(res.matchesFound).toBeGreaterThan(0);
  });
});
