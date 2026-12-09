---
version: 1
slug: "frontend-src-app-tsx"
primary_target: "frontend/src/App.tsx"
related_targets: []
---

# Surface Brief — Project Gipsy HUD

## THESIS
A quiet native macOS companion anchored in AppKit `HudWindow` vibrancy: one living 34px acoustic orb in the draggable header, whisper-quiet hairline telemetry, open SF Pro dialogue, and a Spotlight-anchored command bar with zero nested card chrome.

## OWN-WORLD
Control Center Glass over macOS `HudWindow` vibrancy (`rgba(20, 22, 27, 0.28)` tint, hairline `1px` specular edge `rgba(255, 255, 255, 0.14)`, SF Pro Text / Display optical typography, Apple semantic accents `#0a84ff`, `#30d158`, `#ff9f0a`, `#ff453a`, and `tabular-nums` instrumentation).

## STORY
Gipsy rests in the top notch as a `280x56` capsule showing voice readiness, reacts smoothly when spoken to or clicked, expands to `780x660` with an alive header orb and open conversation canvas, surfaces tool confirmations inline when needed, and collapses back out of the way.

## FIRST VIEWPORT
At `780x660` (expanded) and `280x56` (pill), the entire companion fits cleanly with zero wasted hero boxes: draggable header with the compact animated orb, state summary, telemetry chips, and Events toggle; spacious transcript stream; inline safety gate / modal when active; and bottom Spotlight input bar.

## FORM
`seed:8ca6b6ab10db9bab` — Code-led Control Center Glass built directly in React 19 + Tailwind CSS v4 + native AppKit `HudWindow` vibrancy (`frontend/src/`), with spring-like CSS press feedback (`scale(0.97)` on `:active`), reduced-motion/transparency/contrast media support, and no external web dependencies.

## FINISH
Crisp `1px` top specular highlights (`inset 0 1px 0 rgba(255, 255, 255, 0.12)`), `>=4.5:1` primary/secondary legibility on dark translucent glass (`#f5f5f7` / `rgba(245, 245, 247, 0.68)`), tabular telemetry readouts, slim custom scrollbars, and keyboard-first shortcuts (`Enter`/`Esc`).
