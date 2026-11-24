/**
 * Accessibility and focus management controller for QuickKey.
 * Manages screen reader announcements, focus traps, and keyboard navigation.
 */

export class AccessibilityManager {
  private static liveRegion: HTMLElement | null = null;

  static announce(message: string): void {
    if (typeof document === 'undefined') return;

    if (!this.liveRegion) {
      this.liveRegion = document.createElement('div');
      this.liveRegion.setAttribute('aria-live', 'polite');
      this.liveRegion.setAttribute('aria-atomic', 'true');
      this.liveRegion.className = 'sr-only';
      this.liveRegion.style.position = 'absolute';
      this.liveRegion.style.width = '1px';
      this.liveRegion.style.height = '1px';
      this.liveRegion.style.overflow = 'hidden';
      this.liveRegion.style.clip = 'rect(0,0,0,0)';
      document.body.appendChild(this.liveRegion);
    }

    this.liveRegion.textContent = message;
  }

  static trapFocus(container: HTMLElement, e: KeyboardEvent): void {
    const focusable = container.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === first) {
        last.focus();
        e.preventDefault();
      } else if (!e.shiftKey && document.activeElement === last) {
        first.focus();
        e.preventDefault();
      }
    }
  }
}
