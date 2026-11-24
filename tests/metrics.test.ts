import { describe, it, expect } from 'vitest';
import { MetricsCollector } from '../src/core/metrics';

describe('MetricsCollector', () => {
  it('records latency metrics and computes averages accurately', () => {
    MetricsCollector.clear();
    MetricsCollector.record('search', 10);
    MetricsCollector.record('search', 20);
    MetricsCollector.record('search', 30);

    expect(MetricsCollector.getAverage('search')).toBe(20);
    MetricsCollector.clear();
    expect(MetricsCollector.getAverage('search')).toBe(0);
  });
});
