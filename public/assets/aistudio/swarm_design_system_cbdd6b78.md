---
name: "Swarm Classic"
description: "Energetic, nostalgic social check-in design system inspired by classic Foursquare Swarm with vibrant orange accents, crisp light cards, and playful gamification."
---

## Overview

Swarm Classic revives the playful, community-driven spirit of early location check-in apps. The interface feels lively, immediate, and rewarding—combining crisp white feed cards over a warm off-white canvas with vibrant Swarm orange, coin gold, and venue blue accents. Every interaction celebrates real-world places, friend meetups, streaks, and Mayorships without visual clutter.

## Colors

The palette pairs a high-contrast burnt-orange primary for accessible buttons and headers with classic Swarm orange and coin gold for decorative badges, streaks, and map pins. Neutral surfaces stay warm and bright in light mode, and shift to deep espresso-brown neutrals in dark mode.

- **Primary & Primary Container:** Drives primary check-in actions, active tab states, and the signature Swarm top bar.
- **Secondary & Coin Gold:** Highlights coins, Mayorship crowns, and streak milestones.
- **Tertiary:** Marks venue categories, map pins, and location links.

```yaml
colors:
  swarm-orange: "#FF9F1C"
  coin-gold: "#FFB800"
  venue-blue: "#1D8FE1"
  light:
    primary: "#9A4100"
    on-primary: "#FFFFFF"
    primary-container: "#C25300"
    on-primary-container: "#FFFBFF"
    secondary: "#7C5800"
    on-secondary: "#FFFFFF"
    secondary-container: "#FEB700"
    on-secondary-container: "#6B4B00"
    tertiary: "#00609B"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#0079C3"
    on-tertiary-container: "#FDFCFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F6"
    on-background: "#251913"
    surface: "#FFF8F6"
    surface-dim: "#ECD5CC"
    surface-bright: "#FFF8F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF1EB"
    surface-container: "#FFEAE1"
    surface-container-high: "#FBE3D9"
    surface-container-highest: "#F5DED4"
    on-surface: "#251913"
    surface-variant: "#FDDCCD"
    on-surface-variant: "#584237"
    outline: "#8C7265"
    outline-variant: "#DFC0B2"
    inverse-surface: "#3B2D27"
    inverse-on-surface: "#FFEDE6"
    inverse-primary: "#FFB691"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#FFB691"
    on-primary: "#552000"
    primary-container: "#EA6B19"
    on-primary-container: "#481A00"
    secondary: "#FFDB9D"
    on-secondary: "#412D00"
    secondary-container: "#FEB700"
    on-secondary-container: "#6B4B00"
    tertiary: "#9BCBFF"
    on-tertiary: "#003256"
    tertiary-container: "#2B96E8"
    on-tertiary-container: "#002A48"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1C110B"
    on-background: "#F5DED4"
    surface: "#1C110B"
    surface-dim: "#1C110B"
    surface-bright: "#44362F"
    surface-container-lowest: "#160C07"
    surface-container-low: "#251913"
    surface-container: "#291D17"
    surface-container-high: "#342721"
    surface-container-highest: "#40322B"
    on-surface: "#F5DED4"
    surface-variant: "#584237"
    on-surface-variant: "#DFC0B2"
    outline: "#A78B7E"
    outline-variant: "#584237"
    inverse-surface: "#F5DED4"
    inverse-on-surface: "#3B2D27"
    inverse-primary: "#9E4200"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

**Nunito** brings friendly, rounded warmth to headings, venue titles, and user names. **Lato** handles check-in notes, timestamps, and metadata with crisp legibility on mobile viewports, while **Red Hat Mono** aligns coin counts, streak numbers, and distances cleanly.

```yaml
typography:
  display-lg:
    fontFamily: "Nunito"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Nunito"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Nunito"
    fontSize: 24px
    fontWeight: 800
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Nunito"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Nunito"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Nunito"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Lato"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile-first single-column feed layout built on a strict 4px/8px spacing grid. Feed cards span full container width with 16px horizontal page margins and 12px–16px vertical rhythm between check-in cards, while internal card padding stays at 16px.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 16px
```

## Elevation & Depth

Feed cards sit cleanly on `surface-container-lowest` (`#FFFFFF`) separated from the warm `background` (`#FFF8F6`) by crisp `1px` `outline-variant` borders and minimal vertical lift. Floating actions—such as the central orange Check-in button—use a soft warm-tinted shadow to separate them from scrolling content.

## Shapes

Generous, friendly corner radii echo the classic Swarm bee and hexagon identity. Cards use `md` (16px), interactive pills and chips use `full` (9999px), and venue thumbnails use `DEFAULT` (12px).

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel snappy and tactile. Button presses and like toggles respond within 100ms, while check-in confirmations and sticker pops use a springy deceleration curve. Respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
  checkin-pop:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.18, 0.89, 0.32, 1.28)
```

## Voice & Content Strategy

Copy is warm, playful, and conversational in Turkish. Use sentence case for check-in notes and headings, and clear verb phrases for actions ("Check-in Yap", "Beğen", "Yorum Yaz"). Keep timestamps short and relative ("4 dk önce", "1 sa önce") and display coin counts and streaks with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Avatar** → `@components/avatar.html` — `avatar-image`, `avatar-editable`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
