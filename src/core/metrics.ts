/**
 * High-resolution performance metrics and query latency instrumentation.
 */

export interface MetricSample {
  name: string;
  durationMs: number;
  timestamp: number;
}

export class MetricsCollector {
  private static samples: MetricSample[] = [];

  static record(name: string, durationMs: number): void {
    this.samples.push({
      name,
      durationMs,
      timestamp: Date.now()
    });
    if (this.samples.length > 200) {
      this.samples = this.samples.slice(-200);
    }
  }

  static getAverage(name: string): number {
    const matching = this.samples.filter(s => s.name === name);
    if (matching.length === 0) return 0;
    const total = matching.reduce((sum, s) => sum + s.durationMs, 0);
    return total / matching.length;
  }

  static clear(): void {
    this.samples = [];
  }
}
