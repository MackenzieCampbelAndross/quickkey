/**
 * Icon resolver utility providing deterministic SVG glyph mappings for categories and extensions.
 */

export class IconResolver {
  private static EXTENSION_ICONS: Record<string, string> = {
    pdf: 'FileText',
    docx: 'FileText',
    doc: 'FileText',
    xlsx: 'Table',
    xls: 'Table',
    png: 'Image',
    jpg: 'Image',
    jpeg: 'Image',
    gif: 'Image',
    svg: 'Image',
    mp4: 'Video',
    mp3: 'Music',
    zip: 'Archive',
    rar: 'Archive',
    exe: 'AppWindow',
    rs: 'Code',
    ts: 'Code',
    tsx: 'Code',
    js: 'Code',
    jsx: 'Code',
    py: 'Code'
  };

  static resolveForFile(filenameOrExt: string): string {
    const ext = filenameOrExt.includes('.')
      ? filenameOrExt.split('.').pop()?.toLowerCase() || ''
      : filenameOrExt.toLowerCase();

    return this.EXTENSION_ICONS[ext] || 'File';
  }

  static resolveForCategory(category: string): string {
    switch (category) {
      case 'application': return 'AppWindow';
      case 'folder': return 'Folder';
      case 'system': return 'Sliders';
      case 'calculator': return 'Calculator';
      case 'custom': return 'Terminal';
      case 'web': return 'Globe';
      default: return 'Compass';
    }
  }
}
