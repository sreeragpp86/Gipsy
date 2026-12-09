---
name: Project Gipsy
description: Native macOS Control Center Glass HUD for a local voice and OS automation assistant.
colors:
  system-blue: "#0a84ff"
  system-green: "#30d158"
  system-amber: "#ff9f0a"
  system-red: "#ff453a"
  system-indigo: "#5e5ce6"
  ink-primary: "#f5f5f7"
  ink-secondary: "rgba(245, 245, 247, 0.74)"
  ink-tertiary: "rgba(245, 245, 247, 0.58)"
  surface-shell: "rgba(20, 22, 27, 0.28)"
  surface-elevated: "rgba(26, 28, 34, 0.86)"
  surface-control: "rgba(255, 255, 255, 0.08)"
  border-hairline: "rgba(255, 255, 255, 0.14)"
  border-subtle: "rgba(255, 255, 255, 0.08)"
typography:
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"SF Pro Display\", system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0em"
rounded:
  md: "10px"
  lg: "14px"
  xl: "16px"
  full: "9999px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "16px"
components:
  button-primary:
    backgroundColor: "{colors.system-blue}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "6px 14px"
  button-control:
    backgroundColor: "{colors.surface-control}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
  chip-status:
    backgroundColor: "{colors.surface-control}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
---

# Design System: Project Gipsy

## Overview

**Creative North Star: "Control Center Glass"**

Project Gipsy is designed as a quiet macOS system companion rather than an always-on dashboard. AppKit `NSVisualEffectMaterial::HudWindow` provides real desktop vibrancy behind a light translucent dark veil, leaving typography, inline tool status capsules, and a compact `36px` header orb to do the visual work without decorative card boxes or sci-fi HUD clutter.

**Key Characteristics:**
- Native macOS `HudWindow` vibrancy shows directly through the outer frame (`background: rgba(20, 22, 27, 0.28)` with no heavy CSS blur on the root shell).
- Compact `280x56` notch capsule at rest; `780x660` expanded Spotlight/Control Center sheet when listening, typing, or confirming actions.
- High-legibility `SF Pro` primary ink (`#f5f5f7`) and hairline `1px` specular edges (`rgba(255, 255, 255, 0.14)`).

## Colors

Restrained Apple semantic state accents over translucent neutral charcoal glass.

### Primary
- **Apple System Blue (`#0a84ff`)**: Active listening state, primary Submit / Authorize buttons, focused command border, active microphone toggle, and text selection/caret accent.

### Secondary
- **Apple System Green (`#30d158`)**: Active TTS speaking state, AC power charging indicator, completed tool executions, and connected backend link status.
- **Apple System Amber (`#ff9f0a`)**: Running tool execution, action confirmation warning icon, and Administrator authorization lock icon.
- **Apple System Red (`#ff453a`)**: Backend offline state, low battery below 20%, cancelled tool badge, and high-risk Approve button.
- **Apple System Indigo (`#5e5ce6`)**: Local model reasoning pulse in the header orb (`PROCESSING`).

### Neutral
- **Primary Ink (`#f5f5f7`)**: Main conversation text, headings, active numeric telemetry, and modal titles.
- **Secondary Ink (`rgba(245, 245, 247, 0.74)`)**: Header subtitle, telemetry icon labels, and modal body copy.
- **Tertiary Ink (`rgba(245, 245, 247, 0.58)`)**: Input placeholder text, timestamps, and secondary counters.
- **Shell Surface (`rgba(20, 22, 27, 0.28)`)**: Root HUD container tint allowing macOS AppKit `HudWindow` blur to render cleanly.
- **Elevated Sheet (`rgba(26, 28, 34, 0.86)`)**: Collapsible Activity Log, Risky Action Confirmation dialog, and Administrator Approval overlay.

## Typography

**Display & Body Font:** `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", system-ui, sans-serif`
**Telemetry & Code Font:** `ui-monospace, SFMono-Regular, Menlo, monospace` (`tabular-nums`)

### Hierarchy
- **HUD Title** (`600`, `14px`, `1.25`, `-0.015em`): Top bar identity (`Gipsy`).
- **Dialogue Body** (`400`, `14px`, `1.55`, `0em`): User messages and assistant replies.
- **Subtitle / Helper** (`400`, `11px–13px`, `1.45`): Header live state summary and empty-state prompt.
- **Instrumentation Label** (`500`, `11px`, monospace + `tabular-nums`): CPU, RAM, Battery, Link ping, timestamps, tool names, and keycaps (`Esc`, `↵`).

## Layout

- **Pill Mode (`280x56` window / `264x44` capsule):** Centered transparent viewport, full capsule draggable via `data-tauri-drag-region`, instant mouse-down isolation on action buttons.
- **Expanded HUD (`780x660` window):** Single vertical stack (`px-4 pb-4 pt-3.5`): draggable header (`~52px`), single-line TelemetryStrip (`~34px`), optional collapsible `ExecutionDrawer`, scrollable `flex-1` `TranscriptArea`, inline `ConfirmActionCard`, and bottom-anchored `CommandBar`.

## Elevation & Depth

Depth uses native AppKit vibrancy for the root shell (`gipsy-shell`) paired with hairline `1px` borders and subtle top inner specular highlights (`inset 0 1px 0 rgba(255, 255, 255, 0.14)`). Only transient overlays (`Activity Log`, `Confirm Action`, and `Administrator Approval`) step up to `gipsy-elevated` (`rgba(26, 28, 34, 0.86)`).

## Shapes

- **Capsule Pill:** Full stadium (`9999px`) matching macOS notch geometry.
- **Expanded HUD Window:** Rounded `16px` (`rounded-2xl`) matching Rust `apply_vibrancy(..., Some(16.0))`.
- **Spotlight Prompt Bar & Modals:** `14px` to `16px` corners with `10px` nested icon controls (`rounded-[10px]`).

## Components

### Acoustic Header Orb (`Visualizer`)
Compact `36x36` HiDPI `<canvas>` ring driven by `requestAnimationFrame` reacting smoothly to `audioAmplitude` and semantic state (`IDLE`, `LISTENING`, `PROCESSING`, `EXECUTING_TOOL`, `SPEAKING`), respecting `prefers-reduced-motion: reduce`.

### Pressable Controls (`.gipsy-pressable`)
Respond immediately on pointer-down (`transform: scale(0.96)` in `120ms cubic-bezier(0.16, 1, 0.3, 1)`), with crisp `:focus-visible` macOS blue focus rings.

### Dialogue Stream (`TranscriptArea`)
User prompts render in right-aligned translucent bubbles (`bg-white/[0.11] rounded-[18px] rounded-br-[5px]`); assistant responses sit directly on the glass without outer card chrome, accompanied by compact inline tool pills when tools run.

## Do's and Don'ts

### Do:
- **Do** keep `html`, `body`, `#root` transparent and `.gipsy-shell` lightly tinted so native macOS `HudWindow` vibrancy stays crisp.
- **Do** keep action buttons interactive (`onMouseDown={(e) => e.stopPropagation()}`) inside `data-tauri-drag-region` containers.
- **Do** preserve `prefers-reduced-motion`, `prefers-reduced-transparency`, and `prefers-contrast` media rules.

### Don't:
- **Don't** stack CSS `backdrop-blur-2xl` over `HudWindow` on the root container (it double-blurs and flattens macOS vibrancy).
- **Don't** wrap assistant messages or empty states in unnecessary bordered sub-cards.
- **Don't** expand the orb above compact header scale (`36px`) at the cost of dialogue breathing room.
