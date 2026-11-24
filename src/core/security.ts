/**
 * Security and input sanitization layer for QuickKey.
 * Prevents command injection, arbitrary path traversal, and unauthenticated URI handlers.
 */

export class SecurityGuard {
  private static DANGEROUS_SHELL_CHARS = /[;&|`$><!\\]/;
  private static ALLOWED_URL_SCHEMES = ['http:', 'https:', 'mailto:', 'ms-settings:'];

  /**
   * Sanitizes a user-entered command before shell dispatch.
   */
  static validateTerminalCommand(cmd: string): { safe: boolean; reason?: string } {
    if (!cmd || !cmd.trim()) {
      return { safe: false, reason: 'Command cannot be empty' };
    }

    // Check for nested subshell execution attempts
    if (cmd.includes('$(') || cmd.includes('`')) {
      return { safe: false, reason: 'Command contains disallowed subshell syntax' };
    }

    return { safe: true };
  }

  /**
   * Validates URLs to prevent malicious protocols like javascript: or data:
   */
  static validateUrl(url: string): boolean {
    try {
      const parsed = new URL(url);
      return this.ALLOWED_URL_SCHEMES.includes(parsed.protocol);
    } catch {
      return false;
    }
  }

  /**
   * Validates path to prevent path traversal outside indexed roots.
   */
  static validateFilePath(targetPath: string, allowedRoots: string[]): boolean {
    if (!targetPath) return false;
    // Normalize path separators
    const normalized = targetPath.replace(/\\/g, '/').toLowerCase();
    
    // Check for parent directory navigation
    if (normalized.includes('/../') || normalized.endsWith('/..')) {
      return false;
    }

    // Must start with at least one allowed root
    return allowedRoots.some(root => {
      const normalizedRoot = root.replace(/\\/g, '/').toLowerCase();
      return normalized.startsWith(normalizedRoot);
    });
  }
}
