# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A macOS Apple Silicon developer or power user multitasking across code editors, browsers, and terminals who wants hands-free or quick-type local OS control without leaving their active workspace.

## Product Purpose

Project Gipsy is a fully local, privacy-first macOS voice and command assistant running inside a translucent floating HUD and menu-bar resident shell. Success means waking, commanding, reading screen context, approving risky actions, and getting back to work in seconds with minimal visual footprint and zero cloud dependency.

## Positioning

Unlike cloud voice assistants or heavy terminal scripts, Gipsy combines completely offline speech recognition (`faster-whisper`), local reasoning and multimodal screen vision (`qwen3.5:4b` via Ollama), streaming local speech synthesis (`kokoro-onnx`), and interactive two-tier safety gates inside an interruptible macOS floating surface.

## Operating Context

- **Primary rhythm:** Brief check-in companion. Sits quietly as a draggable pill (`280x56`) or menu-bar icon, expands cleanly when spoken to, triggered by `⌥ + Space`, or clicked, and collapses back out of the way after brief idle periods when not pinned or actively typed in.
- **Work environment:** Floating over code editors, terminal windows, and light or dark desktop apps via macOS AppKit `HudWindow` vibrancy.
- **Primary controls:** Compact living voice state indicator in the header (replacing the oversized 192px canvas box to keep dialogue spacious), conversation transcript with live tool status, interactive risky-action confirmation and admin password gates, and a permanently accessible command bar. Secondary telemetry (CPU, RAM, battery, WebSocket latency) and execution logs remain accessible without crowding the primary view.

## Capabilities and Constraints

- Local Tauri v2 + React 19 + Tailwind CSS v4 shell (`780x660` expanded default, `280x56` pill mode, `alwaysOnTop`, `transparent: true`, `decorations: false`).
- Preserves all WebSocket protocol contracts (`useGipsySocket.ts`): assistant states (`IDLE`, `LISTENING`, `PROCESSING`, `EXECUTING_TOOL`, `SPEAKING`), `audioAmplitude`, `confirm_required` / `confirm_response`, `admin_auth_required` / `admin_auth_submit`, `screen_capture_start` / `end`, `toggle_mic`, `text_command`, `telemetry`, and `logs`.
- Preserves window dragging (`startWindowDrag`), pin/unpin behavior, and non-collapsing behavior while typing or focused.
- Memory budget constraint on 16 GB Apple Silicon: keep rendering lightweight (avoid idle GPU/DOM thrashing).

## Brand Commitments

- **Name:** Project Gipsy
- **Visual direction bound by user:** Pure native macOS craft inspired by Spotlight and Control Center — frosted translucency (`HudWindow` vibrancy), SF system typography (`system-ui` / `-apple-system`), crisp hairline hierarchy, and restrained semantic state accents instead of cyberpunk neon glow.
- **Iconography:** Existing monochrome twin-arc menu-bar glyph (`tray-icon@2x.png`) and Lucide stroke icons.

## Product Principles

1. **Get in, act, get out:** Optimize for fast voice/text check-ins where the prompt, status, and confirmation controls are immediately scannable and dismiss cleanly.
2. **Native calm over sci-fi noise:** Use Apple system materials, balanced spacing, and semantic state color only where state or risk demands attention.
3. **Safety without friction:** Keep benign commands silent and instant; present clear, keyboard-first (`Enter` / `Esc`) inline approvals for risky or admin operations.
4. **Fluid direct manipulation:** Instant pointer-down response, interruptible transitions, 1:1 window dragging, and full support for reduced motion and contrast preferences.

## Accessibility & Inclusion

Respect `prefers-reduced-motion: reduce`, `prefers-reduced-transparency: reduce`, and `prefers-contrast: more`; maintain >=4.5:1 body text contrast over translucent dark macOS glass and full keyboard operability (`Enter`, `Esc`, `⌥ + Space`).
