# Changelog: QuickKey

All notable changes to this project are documented in this file in accordance with Keep a Changelog standards.

## [0.1.0] - 2026-11-24
### Added
- **Global Command Palette:** Spotlight-style floating overlay with instant global keyboard shortcuts (`CommandOrControl+Space`).
- **High-Performance Fuzzy Search:** Substring bonuses, word boundary bonuses, camelCase detection, and match range indices.
- **AST Mathematical Calculator:** Secure recursive-descent math expression evaluator supporting arithmetic, trigonometric functions, powers, logarithms, and unit conversions without `eval()`.
- **Dynamic Search Ranking Engine:** Hybrid scoring algorithm combining fuzzy similarity, logarithmic execution frequency scaling, recency decay (7-day half-life), and favorite weighting.
- **Native Windows Desktop Integration:** Tauri 2 Rust backend for application discovery, system action execution (lock, sleep, restart, taskmgr), and secure shell launching.
- **File and Directory Indexing Engine:** Traversal mechanism with configurable root directories and file extension filtering.
- **Custom Workflow & Command Editor:** UI and manager for user-defined terminal scripts, website shortcuts, and custom triggers.
- **Design System & Theme Engine:** Dark and light visual presets, CSS variable injection, and OS system appearance synchronization.
- **Resilient Storage Architecture:** Two-tier persistence with local storage and non-blocking in-memory fallback for test and headless environments.
- **Automated Test Matrix:** 18 comprehensive Vitest suites with 47 unit and integration tests passing at 100%.
- **Zero-Trust Security Layer:** Input sanitization guards against command injection, directory traversal attacks, and arbitrary URL schemes.
