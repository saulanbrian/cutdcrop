---
name: "Cut D' Crop Design System"
description: "Crisp, structured study-tool design system for Cut D' Crop with soft lavender paper surfaces, muted plum primary actions, rose berry accents, and geometric-humanist typography."
---

## Overview

Cut D' Crop is an AI summarizer and quiz generator built for students preparing for exams. The interface pairs a soft, lavender-tinted paper canvas with calm muted-plum primary actions and clean, tappable cards so learners can scan their reading queue, spot failed uploads immediately, and access per-item actions without visual fatigue.

## Colors

There is one appearance only. Do not add a dark/light mode split.

The palette pairs a calm, muted **Plum Indigo** primary (`#433371` / `#5B4B8A`) for focus and study actions with a soft **Rose Berry** secondary (`#A92F61`) reserved for subtle highlights. Surfaces step gently from warm lavender-tinted paper (`#FAF9FE`) to pure white cards (`#FFFFFF`) with soft lavender-gray outlines (`#CAC4D1`) that stay easy on the eyes during long study sessions.

- **Primary:** Muted plum indigo for active navigation tabs, progress rings, and primary actions.
- **Secondary:** Rose berry accent used sparingly for highlights and urgent study cues.
- **Semantic Status:** Green (`success`) indicates summaries or quizzes ready to study; red (`error`) flags failed summarizations with a clear retry path.

```yaml
colors:
  primary: "#433371"
  on-primary: "#FFFFFF"
  primary-container: "#5B4B8A"
  on-primary-container: "#D2C1FF"
  secondary: "#A92F61"
  on-secondary: "#FFFFFF"
  secondary-container: "#FD71A4"
  on-secondary-container: "#710039"
  tertiary: "#695F0A"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#BAAD54"
  on-tertiary-container: "#484000"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  warning-container: "#FFF7ED"
  info: "#2563EB"
  info-container: "#EFF6FF"
  background: "#FAF9FE"
  on-background: "#1A1C1F"
  surface: "#FAF9FE"
  surface-dim: "#DAD9DE"
  surface-bright: "#FAF9FE"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F4F3F8"
  surface-container: "#EEEDF2"
  surface-container-high: "#E8E7EC"
  surface-container-highest: "#E3E2E7"
  on-surface: "#1A1C1F"
  surface-variant: "#E7E0ED"
  on-surface-variant: "#49454F"
  outline: "#7A7580"
  outline-variant: "#CAC4D1"
  inverse-surface: "#2F3034"
  inverse-on-surface: "#F1F0F5"
  inverse-primary: "#CEBDFF"
```

## Typography

**Plus Jakarta Sans** anchors headings and card titles with geometric clarity, while **Instrument Sans** handles body copy, summaries, and metadata with high legibility at small mobile sizes. **Source Code Pro** is reserved for numeric counters, question ratios (`2/8`, `9/23`), and dates using `tabular-nums`. **Instrument Serif** is reserved for the Cut D' Crop wordmark.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.3px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: -0.2px
  wordmark:
    fontFamily: "Instrument Serif"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: -0.01em
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile-first single-column **Fluid Grid** (390px target viewport) with generous 20px outer page margins (`page-margin`) and 16px vertical card gaps (`gutter-md`). Cards use 16px–20px internal padding (`gutter-md` to `gutter-lg`) so titles, descriptions, and status actions breathe cleanly without crowding. A fixed bottom navigation bar separates the primary destination tabs (`Summaries`, `Quizzes`) from the primary creation action.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 20px
  gutter-xl: 24px
  section: 32px
  page-margin: 20px
```

## Elevation & Depth

Flat **Structured Grid** surfaces with crisp `1.5px` outlines (`outline-variant`) and subtle tonal stepping (`surface` → `surface-container-lowest` for cards, `surface-container-low` for filter chips and secondary wells). Avoid heavy drop shadows; use clean geometric dividers and border contrast to separate header, card body, and action footer.

## Shapes

Structured, crisp geometry with an `8px` (`DEFAULT` / `md`) corner radius on study cards and action buttons, `6px` (`sm`) on status badges and thumbnails, and `9999px` (`full`) reserved for filter chips, progress rings, and avatar frames.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and purposeful. Interactive state changes (filter chip selection, card press, tab switch) land in `120ms` with `ease-out`, while progress rings and card entries settle in `220ms`. Nothing loops or bounces.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  tray-fade:
    duration: 180ms
    delay: 0ms
    timingFunction: ease
```

## Voice & Content Strategy

- **Tone of voice:** Encouraging, clear, and academic without being stiff. Speak directly to the student ("Ready to study", "Resume quiz", "Retry upload") rather than using generic system phrasing ("No description provided", "Ready to play").
- **Capitalisation:** Sentence case for all headings, card titles (preserving user-given document names like `Philo`, `taxsession`, `lo1`), buttons, and status pills. Stitch component sheets use title case for a few primary CTAs (`Generate Quiz`, `Read Summary`, `Go to Summaries`) — follow the sheet when one exists.
- **Terminology:** Use **Summaries** for uploaded/generated study guides and **Quizzes** for active-recall question sets.
- **Button and action labels:** Actionable verb phrases (`Read summary`, `Resume quiz`, `Retry upload`, `New summary`, `Generate quiz`).
- **Empty, loading, and error states:** Failed items explain what happened and surface a direct `Retry` button inline.
- **Numbers, dates, and units:** Use `tabular-nums` for question counts (`2/8`, `9/23`), percentages, and short dates (`Mar 9`, `Nov 17`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-primary-disabled`, `button-secondary`, `button-icon`, `button-with-icon`, `button-accent`, `button-destructive`, `button-destructive-icon`, `button-ghost`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
