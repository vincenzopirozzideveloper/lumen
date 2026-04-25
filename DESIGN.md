---
version: alpha
name: Lumen Noir
description: Cyberpunk editorial. Wet-floor neon, glass HUD, oversized display type. For content with gravitas plus future-vision.
colors:
  bg-deep: "#0A1518"
  bg-elevated: "#10222A"
  bg-overlay: "rgba(10, 21, 24, 0.65)"
  neon-cyan: "#19E5E5"
  neon-magenta: "#FF2EAA"
  neon-violet: "#7C4DFF"
  electric-mist: "#4ADEF5"
  ink: "#FFFFFF"
  ink-muted: "#9CB4BB"
  border-glow: "rgba(25, 229, 229, 0.35)"
typography:
  display:
    fontFamily: Space Grotesk
    fontSize: 5rem
    fontWeight: 700
    letterSpacing: "-0.03em"
    lineHeight: 0.95
  h1:
    fontFamily: Space Grotesk
    fontSize: 3.5rem
    fontWeight: 700
    letterSpacing: "-0.02em"
  h2:
    fontFamily: Space Grotesk
    fontSize: 2rem
    fontWeight: 600
  body-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: 400
    letterSpacing: "0.08em"
    textTransform: uppercase
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 16px
  pill: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  hero: 128px
shadows:
  glow-cyan: "0 0 40px rgba(25, 229, 229, 0.45)"
  glow-magenta: "0 0 40px rgba(255, 46, 170, 0.45)"
  inset-glow: "inset 0 0 80px rgba(25, 229, 229, 0.15)"
components:
  button-primary:
    backgroundColor: "{colors.neon-cyan}"
    textColor: "{colors.bg-deep}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    fontFamily: JetBrains Mono
    boxShadow: "{shadows.glow-cyan}"
  button-glass:
    backgroundColor: "rgba(255,255,255,0.08)"
    backdropFilter: "blur(20px)"
    borderColor: "rgba(255,255,255,0.18)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  hud-ring:
    borderColor: "{colors.border-glow}"
    rounded: "{rounded.pill}"
    size: "75vmin"
  caption-label:
    typography: "{typography.caption}"
    textColor: "{colors.ink-muted}"
---

## Overview

Lumen Noir is cinema for the web. Wet asphalt, neon strip lights, hooded silhouettes, slow camera moves. The reader is dropped into a darkroom and led with light. Every element either glows, blurs, or recedes.

## Colors

The palette is built on three dynamics: deep teal void, two opposing neons (cyan vs magenta) treated as complementary characters, and a single ink white for text. Cyan is "now / clarity / safety". Magenta is "desire / heat / risk". They never sit at equal volume in the same composition: one always dominates, the other accents.

- `bg-deep` is the canvas. Never use pure black; the teal undertone keeps the screen alive.
- `neon-cyan` drives interactive elements and primary CTAs.
- `neon-magenta` marks emotion, accent, and one-of-a-kind highlights.
- `neon-violet` bridges them in gradients only, never as solid fill.
- `ink` is reserved for text; never tint it.
- `ink-muted` is the caption color; pair it with mono type.

## Typography

Two voices: editorial display (Space Grotesk, tight tracking, oversized) and technical mono (JetBrains Mono, uppercase, wide tracking). The body in between is Inter to keep readability. Hero headlines must break the grid and bleed past 4xl on desktop. Captions act as instrument labels: small, monospaced, all caps, glowing on hover.

## Layout

12-column grid. Hero is full-bleed with subject anchored at 5/12 to 8/12, leaving negative space for the hero headline at 1/12 to 5/12. Side annotations (left/right thirds) act as cinematographic subtitles, never primary content. Above-the-fold breathes; below-the-fold is denser, editorial.

## Elevation & Depth

Elevation in this system is light, not shadow. A surface "rises" by gaining a glow halo (cyan on neutral surfaces, magenta on accent surfaces) and a subtle backdrop-blur layer behind it. Avoid drop-shadows; use box-shadow with rgba glow.

## Shapes

The circle is the signature: hud-ring, scroll dot, button-pill. Avoid sharp 90-degree corners on interactive elements. Squares appear only as image frames or video plates.

## Components

- Buttons come in three modes: primary (glowing pill), glass (frosted blur), ghost (text only with underline reveal).
- The hud-ring is a hero-only element; never repeat below the fold.
- Cards have no fill; they are border-glow + backdrop-blur + content.

## Do's and Don'ts

- Do: animate glow intensity on scroll/hover, never just opacity.
- Do: pair cyan with white text, magenta with cyan small caps for accent stacks.
- Don't: use both neons at the same intensity in one viewport.
- Don't: use shadow black; depth is light, not absence of light.
- Don't: round-corner images, it breaks the editorial gravity.
- Don't: introduce a third neon hue (greens, oranges, yellows). The palette is sealed.
