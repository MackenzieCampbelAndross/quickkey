# QuickKey

[![Release](https://img.shields.io/badge/release-v0.1.0-blue.svg)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Tests](https://img.shields.io/badge/tests-47%20passed-brightgreen.svg)](TESTING.md)
[![Rust](https://img.shields.io/badge/Rust-1.92.0-orange.svg)](https://www.rust-lang.org/)
[![Tauri 2](https://img.shields.io/badge/Tauri-v2.0-blueviolet.svg)](https://tauri.app/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)](https://www.typescriptlang.org/)

> **Keyboard-Driven Desktop Launcher & Productivity HUD for Windows**

QuickKey is a lightning-fast, keyboard-driven desktop launcher engineered with **Tauri 2**, **Rust**, **React**, and **TypeScript**. It empowers developers, power users, and knowledge workers to launch applications, search files, evaluate complex mathematical formulas, run system actions, and trigger custom automation pipelines with single-stroke global keybindings.

---

## Key Features

- **Global Spotlight-Style HUD**: Invoke anywhere with `Ctrl+Space` (or `Cmd+Space`) without losing desktop context.
- **Sub-50ms Fuzzy Search**: Intelligent ranking algorithm incorporating exact matches, prefix scoring, word boundary bonuses, and consecutive character detection.
- **AST Mathematical Engine**: Zero-eval, recursive-descent math evaluator supporting arithmetic, trigonometric functions (`sin`, `cos`, `tan`), exponents (`^`), logarithms (`log`, `ln`), square roots (`sqrt`), and base representations (hex, bin).
- **Adaptive Search Ranking**: Logarithmic execution frequency multiplier coupled with exponential recency decay (7-day half-life) to surface your most relevant actions first.
- **Windows System Integrations**: Native shortcuts for Workstation Lock, Sleep, Shutdown, Restart, Task Manager, Settings, and Command Prompt.
- **File & Directory Indexing**: Directory walker indexing common system locations and customizable extensions (`.exe`, `.lnk`, `.pdf`, `.docx`, `.xlsx`, `.txt`).
- **Custom Workflow Studio**: Define custom URL triggers (e.g. `gh` -> GitHub), terminal commands, and scripts with customizable hotkeys and icons.
- **Local-First & Zero-Telemetry**: Absolute data sovereignty. All history, preferences, and workflows reside exclusively on your local machine with full export/import capabilities.
- **Dark & Light Design System**: Tailored high-contrast typography, customizable palettes, and OS system appearance synchronization.

---

## Architecture Overview

QuickKey adheres to a strict layered desktop architecture:

```
+-----------------------------------------------------------+
|                   React + TypeScript UI                   |
|  (CommandPalette, SearchInput, ResultList, Preview HUD)   |
+-----------------------------------------------------------+
                             |
             JSON-RPC Native IPC Bridge (Tauri 2)
                             |
+-----------------------------------------------------------+
|                    Rust Native Backend                    |
|  - Process Spawner (cmd.exe, rundll32, powershell)        |
|  - Windows Registry & Start Menu App Discovery            |
|  - Low-level Global Hotkey Manager (tauri-plugin)         |
+-----------------------------------------------------------+
                             |
+-----------------------------------------------------------+
|               Local Persistence Layer                     |
|  - AppSettings (JSON / localStorage with memory fallback) |
|  - Execution Frequency & Recency Telemetry                |
+-----------------------------------------------------------+
```

---

## Installation & Getting Started

### Prerequisites
- Node.js 20+ and npm
- Rust 1.80+ and Cargo
- Windows 10/11 x64

### Development Setup
```bash
# Clone the repository
git clone https://github.com/MackenzieCampbelAndross/quickkey.git
cd quickkey

# Install frontend dependencies
npm install

# Start Vite dev server + Tauri desktop window
npm run tauri dev
```

### Building for Production
```bash
# Compile web assets
npm run build

# Compile native Windows desktop binary
cd src-tauri
cargo build --release
```

---

## Running the Automated Test Suite

QuickKey is maintained under 100% automated test coverage across its domain services:

```bash
# Run all 18 Vitest test suites
npm test

# Run Rust backend verification
cd src-tauri && cargo check
```

---

## Project Documentation
- [SPECIFICATION.md](SPECIFICATION.md) — Comprehensive technical requirements and domain specifications.
- [ARCHITECTURE.md](ARCHITECTURE.md) — System components, data pipelines, and security boundaries.
- [DEVELOPMENT.md](DEVELOPMENT.md) — Local development guidelines, linting rules, and contributing workflow.
- [TESTING.md](TESTING.md) — Automated test suite matrix and coverage reports.
- [CHANGELOG.md](CHANGELOG.md) — Release notes and milestone history.

---

## License
Distributed under the MIT License. Copyright (c) 2026 Mackenzie Campbel Andross.
