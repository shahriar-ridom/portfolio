---
name: Shahriar Ridom Portfolio
description: Warm paper, crisp ink, and highlighter yellow built like an annotated accessibility audit report.
colors:
  paper: "#fbfaf7"
  surface: "#ffffff"
  wash: "#f3f1ec"
  ink: "#15181d"
  ink-soft: "#4a5160"
  line: "#e5e2da"
  line-strong: "#c9c5bb"
  control: "#767b85"
  placeholder: "#6b717c"
  highlight: "#ffd23f"
  highlight-wash: "#fff4c7"
  pass: "#0d6b45"
  pass-wash: "#e5f2eb"
  fail: "#a3271d"
  fail-wash: "#fbebe8"
  night: "#15181d"
  night-soft: "#c3c8d1"
typography:
  hero:
    fontFamily: "Source Sans 3, Source Sans 3 Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  display:
    fontFamily: "Source Sans 3, Source Sans 3 Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  h1:
    fontFamily: "Source Sans 3, Source Sans 3 Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  h2:
    fontFamily: "Source Sans 3, Source Sans 3 Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  h3:
    fontFamily: "Source Sans 3, Source Sans 3 Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
  title:
    fontFamily: "Source Sans 3, Source Sans 3 Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
  lead:
    fontFamily: "Source Sans 3, Source Sans 3 Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Source Sans 3, Source Sans 3 Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  secondary:
    fontFamily: "Source Sans 3, Source Sans 3 Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  meta:
    fontFamily: "ui-monospace, SF Mono, Cascadia Mono, Segoe UI Mono, Menlo, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.12em"
rounded:
  none: "0px"
  sm: "8px"
  md: "12px"
  lg: "20px"
  xl: "24px"
  panel: "28px"
  band: "32px"
  pill: "9999px"
spacing:
  gutter-mobile: "20px"
  gutter-tablet: "32px"
  gutter-desktop: "48px"
  section-mobile: "56px"
  section-desktop: "96px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
    height: "44px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
    height: "44px"
  button-accent:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
    height: "44px"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
    height: "44px"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
---

# Design System: Shahriar Ridom Portfolio

## Overview

**Creative North Star: "The Annotated Audit Report"**

This site looks and reads like a well-printed accessibility audit laid on a warm desk: off-white paper, deep charcoal ink, crisp hairline rules, and one unmistakable highlighter yellow reserved for marks that matter. Instead of stock photography or decorative gradients, real code findings, structured before-and-after diffs, and authentic product screenshots carry the visual weight.

Dark "night" bands anchor the hero and case study headers so the promise and primary action land immediately, while the rest of each page breathes on calm, flat paper surfaces with hairline separation. Every color pair is verified at WCAG 2.2 AA or better (most exceed AAA), focus rings are engineered to stay unmistakable on both light and dark surfaces, and browser chrome (`::selection`, `caret-color`, `themeColor`) follows the exact palette.

**Key Characteristics:**
- Warm paper canvas (`#fbfaf7`) paired with deep ink (`#15181d`) and one brand accent (`#ffd23f` highlighter yellow).
- Real artifacts over stock visuals: inline SVG doodles, diff-style finding cards, and pre-sized WebP product screenshots for Luma.
- High-contrast two-tone focus rings (`ink` outline + `focus` yellow halo, inverted on dark bands) with `forced-colors` fallback.
- Calm flat layout everywhere except the signature hard yellow offset shadow on the hero finding card and contact form panel.
- Self-hosted variable `Source Sans 3` with metric-matched fallback and `ui-monospace` reserved for labels, code, and dates.

## Colors

A restrained editorial palette built on warm neutrals, semantic pass/fail washes, and one highlighter accent that never sits as text on light backgrounds.

### Primary
- **Highlighter Yellow** (`#ffd23f`): Brand accent and primary action fill on dark bands (`12.32:1` against ink). Used for active nav underlines, `::selection`, focus halos, the `SR` badge mark, and the signature offset shadow.
- **Highlighter Wash** (`#fff4c7`): Soft tint for the active phone-menu link and "Not tested yet" callouts (`16.11:1` ink contrast, `7.21:1` ink-soft contrast).

### Semantic
- **Pass Green** (`#0d6b45`) / **Pass Wash** (`#e5f2eb`): Passing checks, "after" code diffs, and success states (`5.69:1` on pass-wash, `6.55:1` on surface).
- **Fail Red** (`#a3271d`) / **Fail Wash** (`#fbebe8`): Errors, destructive actions, and "before" code diffs (`6.33:1` on fail-wash, `7.33:1` on surface).

### Neutral
- **Paper** (`#fbfaf7`): Page background and `themeColor` (`17.05:1` ink contrast).
- **Surface** (`#ffffff`): Crisp white cards, inputs, and table/grid cells (`17.79:1` ink contrast).
- **Wash** (`#f3f1ec`): Subtle tinted surface for hover states, code blocks, and doodle previews (`15.76:1` ink contrast).
- **Ink** (`#15181d`) / **Night** (`#15181d`): Primary text, primary buttons, and dark band background.
- **Ink Soft** (`#4a5160`): Secondary copy on light surfaces (`7.63:1` on paper, `6.88:1` on fail-wash).
- **Night Soft** (`#c3c8d1`): Secondary copy on dark bands (`10.59:1` on night).
- **Line** (`#e5e2da`) / **Line Strong** (`#c9c5bb`): Hairline borders and link underlines.
- **Control** (`#767b85`): Input borders (passes WCAG 1.4.11 non-text contrast: `4.07:1` on paper, `4.25:1` on surface).
- **Placeholder** (`#6b717c`): Input placeholder text (`4.91:1` on surface, passing WCAG 1.4.3 AA for text).

### Named Rules
**The Highlighter Rule.** Highlighter yellow (`#ffd23f`) is only ever a background behind ink text (`#15181d`), a mark on dark ink (`#15181d`), a focus halo, or a decorative block—never yellow text on white or paper.

**The Placeholder Contrast Rule.** Never use `--color-control` (`#767b85`, `4.25:1`) for placeholder or body text; use `--color-placeholder` (`#6b717c`, `4.91:1`) so form hints remain WCAG AA compliant.

## Typography

**Display / Body Font:** Self-hosted variable `Source Sans 3` (`400–600`) with a metric-matched `Arial` fallback (`Source Sans 3 Fallback`) to eliminate layout shift. **Label-Mono Font:** `ui-monospace` system stack (`SF Mono`, `Cascadia Mono`, `Segoe UI Mono`, `Menlo`, `Consolas`) reserved for code diffs, shell commands, keycaps, section markers, and metadata.

### Hierarchy
- **Hero** (`600`, `4rem` / `64px`, `1.1`, `-0.02em`): Desktop homepage headline.
- **Display** (`600`, `3.5rem` / `56px`, `1.1`, `-0.02em`): Tablet hero and `/luma` display headline.
- **H1** (`600`, `3rem` / `48px`, `1.1`, `-0.02em`): Standard page titles and case study headers.
- **H2** (`600`, `2rem` / `32px`, `1.15`, `-0.015em`): Section headings (steps up to `2.5rem` on `sm+`).
- **H3** (`600`, `1.5rem` / `24px`, `1.25`): Sub-section headings and modal/status titles.
- **Title** (`600`, `1.25rem` / `20px`, `1.3`): Site wordmark, footer heading, and card headings.
- **Lead** (`400`, `1.125rem` / `18px`, `1.6`): Hero summaries and section lead paragraphs (capped around `65ch`).
- **Body** (`400`, `1rem` / `16px`, `1.6`): Default reading text across pages, nav links, and form fields.
- **Secondary** (`400`, `0.875rem` / `14px`, `1.5`): Captions, hints, proofs, and admin controls.
- **Meta** (`600`, `0.75rem` / `12px`, `1.4`, `0.12em` tracking, mono): Floor size for uppercase tags and WCAG rule labels. Nothing renders below `12px`.

## Layout

Full-width header and footer bands enclose a centered `1280px` page column (`container`). Gutters scale from `20px` (mobile) to `32px` (`sm: 640px`) and `48px` (`lg: 1024px`). Dark bands use edge-to-edge bleed on phones (`-mx-5`, zero radius) and snap inside the column as rounded panels (`32px`) from `640px` upward. Section vertical rhythm is `56px` on phones (`py-14`) and `96px` on desktop (`md:py-24`). Grids collapse cleanly to single columns on phones and never clip or hide overflow horizontally.

## Elevation & Depth

The system is overwhelmingly **flat with hairline borders and tonal layering**. Separation comes from `#e5e2da` (`1px`) hairlines and shifts between `paper` (`#fbfaf7`), `surface` (`#ffffff`), and `wash` (`#f3f1ec`).

**Shadow Vocabulary:**
- **Signature Hard Offset** (`6px 6px 0 #ffd23f` mobile, `8px 8px 0 #ffd23f` `sm+`, `14px 14px 0 #ffd23f` on OG image): Reserved strictly for the hero finding card, contact form panel, and OG share card.
- **Phone Menu Drop** (`0 12px 24px -12px rgba(21,24,29,0.06)`): Subtle ground shadow under the expanded mobile disclosure drawer.
- **Focus Ring** (`outline: 3px solid #15181d; outline-offset: 2px; box-shadow: 0 0 0 7px #ffd23f`): Two-tone WCAG 2.4.13 focus halo; inverted on `.on-night` surfaces and mapped to `Highlight` in `forced-colors`.

### Named Rules
**The Two-Shadow Rule.** Only the hero/contact signature panels (and their OG card counterpart) may wear the hard yellow offset shadow. Every other card, callout, and list stays flat on a `1px` hairline border.

## Shapes

Rounded yet structured geometry gives the report warmth without feeling toy-like. Buttons, badges, and desktop nav pills are full capsules (`9999px`). Dark hero bands use generous `32px` corners on desktop (`0px` edge-to-edge on mobile), signature cards use `28px`, feature grids use `24px`, inner cards and code blocks use `20px`, inputs and mobile nav links use `12px–16px`, and the `SR` monogram mark uses `8px` (`9px` in favicon).

## Components

- **Buttons (`button.primary`, `secondary`, `accent`, `light`, `compact`)**: Full pill (`9999px`), minimum `44px` tall, `600` weight, `150ms` ease-out transform press (`active:scale-[0.98]`). `primary` uses `#15181d` fill and white text; `accent` uses `#ffd23f` fill and `#15181d` text exclusively on dark bands; `secondary` uses a `1px` ink outline that fills on hover.
- **Navigation (`navLinkClass`, `menuLinkClass`)**: Desktop links sit in a centered header with a `3px` inset highlighter underline (`aria-current="page"`). Mobile uses a native `<details>` disclosure with `Escape` handling, `48px` rows, and a `#fff4c7` active wash.
- **Form Fields (`ContactForm`, admin `styles.ts`)**: `surface` background on public contact (`paper` in admin), `1px` `#767b85` border (`border-control`), `#6b717c` placeholder (`4.91:1`), `2px` `#a3271d` border on `aria-invalid`, and native two-tone `:focus-visible` ring (never stripped with `outline-none`).
- **Signature Finding Card (`FindingCard`)**: White panel displaying a structured accessibility issue with monospace code diffs (`fail-wash` before, `pass-wash` after) and the hard yellow offset shadow.
- **Section Label (`eyebrow`, `eyebrowNight`)**: Small `10px` square in `#ffd23f` paired with uppercase tracked `12px` mono text.
- **Brand Mark (`SR` monogram & `icon.svg`)**: `#15181d` rounded square (`8px–9px` radius) with `#ffd23f` `SR` text or stylized `S` stroke.

## Do's and Don'ts

### Do:
- **Do** keep every text/background pair at `>= 4.5:1` (`>= 3:1` only for large text and non-text borders like `--color-control`).
- **Do** reuse `--color-placeholder` (`#6b717c`) for placeholders and `--color-fail` (`#a3271d`) for errors across public and admin UI.
- **Do** preserve `min-h-11` (`44px`) touch targets on interactive controls, buttons, and footer links on coarse pointers.
- **Do** keep `.on-night` on dark bands so `:focus-visible` and `caret-color` invert cleanly to highlighter yellow.
- **Do** wrap `profile.fullName` and fixed brand tokens in `translate="no"`.
- **Do** sync `icon.svg`, `themeColor` (`#fbfaf7`), and `og.tsx` whenever any core palette token changes.

### Don't:
- **Don't** render `#ffd23f` (highlighter yellow) as text on `#fbfaf7`, `#ffffff`, or `#f3f1ec`.
- **Don't** add `outline-none` to interactive controls or inputs without a high-contrast `:focus-visible` replacement.
- **Don't** scatter the hard offset yellow shadow onto secondary cards or grids; keep it for signature hero/contact panels only.
- **Don't** introduce font sizes below `12px` (`0.75rem`) or literal hex colors outside `globals.css` tokens.
- **Don't** add overlay widgets, decorative gradients, or infinite looping animations.
