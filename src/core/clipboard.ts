/**
 * Clipboard utility service supporting text, snippets, and execution payload transfers.
 */

export class ClipboardService {
  static async copyText(text: string): Promise<boolean> {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {
        console.warn('Clipboard write error:', err);
      }
    }
    return false;
  }

  static async readText(): Promise<string> {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        return await navigator.clipboard.readText();
      } catch (err) {
        console.warn('Clipboard read error:', err);
      }
    }
    return '';
  }
}
