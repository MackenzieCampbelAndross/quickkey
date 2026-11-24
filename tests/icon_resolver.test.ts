import { describe, it, expect } from 'vitest';
import { IconResolver } from '../src/core/icon_resolver';

describe('IconResolver', () => {
  it('resolves appropriate icon glyphs for common file extensions', () => {
    expect(IconResolver.resolveForFile('report.pdf')).toBe('FileText');
    expect(IconResolver.resolveForFile('photo.png')).toBe('Image');
    expect(IconResolver.resolveForFile('code.ts')).toBe('Code');
    expect(IconResolver.resolveForFile('archive.zip')).toBe('Archive');
  });

  it('resolves deterministic icons for command categories', () => {
    expect(IconResolver.resolveForCategory('application')).toBe('AppWindow');
    expect(IconResolver.resolveForCategory('folder')).toBe('Folder');
    expect(IconResolver.resolveForCategory('system')).toBe('Sliders');
  });
});
