---
version: alpha
name: Riwaq
description: Arabic-first, RTL design system for a mall and mixed-use property operations platform. Calm premium, heritage-modern, built for daily operational use on web and mobile.
colors:
  primary: "#0F3B3C"
  primary-700: "#0A2B2C"
  primary-500: "#1F5C5D"
  primary-100: "#DCEAE8"
  secondary: "#C9A24B"
  secondary-700: "#8A6514"
  secondary-100: "#F5EBD2"
  surface: "#FBF8F1"
  surface-raised: "#FFFFFF"
  sand: "#F3EBDA"
  sand-300: "#E8DFCB"
  on-surface: "#14302F"
  on-surface-muted: "#5B6B69"
  outline: "#E2D9C6"
  on-primary: "#F3EBDA"
  success: "#246A5A"
  success-100: "#DCEDE7"
  warning: "#7A570F"
  warning-100: "#F5EBD2"
  error: "#A93522"
  error-100: "#F6DDD7"
  info: "#2F6690"
  info-100: "#DCE8F2"
  dark:
    surface: "#0B1F20"
    surface-raised: "#12292A"
    on-surface: "#EDE6D6"
    on-surface-muted: "#9DB0AE"
    outline: "#22403F"
typography:
  headline-display:
    fontFamily: Noto Kufi Arabic
    fontSize: 40px
    fontWeight: 800
    lineHeight: 1.25
  headline-lg:
    fontFamily: Noto Kufi Arabic
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.3
  headline-md:
    fontFamily: Noto Kufi Arabic
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.4
  body-lg:
    fontFamily: IBM Plex Sans Arabic
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.7
  body-md:
    fontFamily: IBM Plex Sans Arabic
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.7
  body-sm:
    fontFamily: IBM Plex Sans Arabic
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
  label-md:
    fontFamily: IBM Plex Sans Arabic
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
  numeric-kpi:
    fontFamily: IBM Plex Sans
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.1
    fontFeature: "'tnum' 1"
  numeric-md:
    fontFamily: IBM Plex Sans
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: "'tnum' 1"
rounded:
  sm: 6px
  md: 10px
  lg: 16px
  xl: 24px
  full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
motion:
  state-change:
    duration: 150ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    height: 44px
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.primary-500}"
  button-accent:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.primary-700}"
    rounded: "{rounded.md}"
    height: 44px
  button-secondary:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    height: 44px
  card:
    backgroundColor: "{colors.surface-raised}"
    rounded: "{rounded.lg}"
    padding: 20px
  sidebar:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    width: 264px
  kpi-tile:
    backgroundColor: "{colors.surface-raised}"
    typography: "{typography.numeric-kpi}"
    rounded: "{rounded.lg}"
    padding: 20px
  status-chip-ok:
    backgroundColor: "{colors.success-100}"
    textColor: "{colors.success}"
    rounded: "{rounded.full}"
  status-chip-at-risk:
    backgroundColor: "{colors.warning-100}"
    textColor: "{colors.warning}"
    rounded: "{rounded.full}"
  status-chip-breached:
    backgroundColor: "{colors.error-100}"
    textColor: "{colors.error}"
    rounded: "{rounded.full}"
  input-default:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    height: 44px
---

# Riwaq design system

## Overview

Riwaq (رِواق) is the covered colonnade that joins the shops of a traditional Arab market. The product is the arcade that holds a mall together: tenants, maintenance, permits, staff and security in one calm place.

The feeling is quiet luxury and control: a deep teal ground, warm sand surfaces and brass details, like a well-kept Gulf mall lobby. It must also work under pressure: an operations manager scans it in two seconds and knows what is late.

- Arabic first. Every screen is designed right-to-left (dir="rtl") with Arabic copy. English is a mirrored LTR version of the same components.
- Two products, one system: a web admin console (operations, management) and a mobile app (tenants; supervisors and technicians).
- Western digits (0-9) in tables, KPIs, times and IDs for fast scanning. Dates in Gregorian, short format.

## Colors

Deep Teal (primary) is the brand: sidebars, headers, primary buttons, selected states. Warm Sand and soft off-white are the working surfaces. Brass (secondary) is the jewel: use it sparingly for highlights, the logo, the one key accent per screen, and progress toward a deadline. Never use brass for large fields or body text.

Status colors carry fixed meaning everywhere: success green = on time / approved / present; brass-dark = at risk / pending / due soon; brick red = SLA breached / rejected / absent; info blue = informational only. Always pair status color with a text label, never color alone.

Dark mode uses a near-black teal ground with sand text; brass stays the accent.

## Typography

Noto Kufi Arabic for headlines: geometric Kufi with heritage character. IBM Plex Sans Arabic for body, tables and forms. IBM Plex Sans (Latin) for numbers, codes and English; it is the same family as the Arabic body, so mixed Arabic/English lines sit on one baseline. Numbers in KPIs use tabular figures. Never use more than two weights on one screen. Arabic text never uses letter-spacing or all-caps styling.

## Layout

Web console: right-side sidebar (RTL) 264px in Deep Teal with the logo at the top, content area on Warm Off-White, max content width 1440px, 12-column grid, 24px gutters. Top bar holds site switcher (property name), global search, notifications and user menu (on the left in RTL).

Mobile: 4-5 item bottom navigation, 16px side margins, large 48px tap targets, primary action as a full-width bottom button.

Spacing follows a 4px base: 8, 12, 16, 24, 32, 48.

## Elevation & Depth

Mostly flat. Cards are white on the off-white ground with a 1px warm outline (#E2D9C6) and at most a very soft shadow (0 1px 2px rgba(15,59,60,.06)). Modals and drawers get one stronger shadow (0 16px 40px rgba(15,59,60,.18)). Hierarchy comes from color fields (teal sidebar, sand panels), not from heavy shadows.

## Shapes

Rounded but disciplined: 10px for buttons and inputs, 16px for cards, full pills for status chips and filters. The brand's signature shape is the arch: use a pointed-arch silhouette for the logo, empty-state illustrations, avatar frames on the login screen, and as a subtle header motif. Do not overuse; one arch motif per screen at most.

## Motion & Micro-interaction

Short and calm: 150ms state changes, 220ms for drawers and sheets. No bouncing. A live SLA countdown may pulse once when crossing into "at risk".

## Voice & Content Strategy

Modern Standard Arabic that is short and respectful, never stiff; English is plain and professional. Lead with the fact and the number, then the action: "3 بلاغات قربت تتخطى وقت الاستجابة" / "3 tickets near SLA breach". Use "طلب" for tenant requests, "بلاغ" for maintenance tickets, "تصريح" for permits, "مخالفة" for violations, "وردية" for shifts. Buttons are verbs: "اعتماد"، "تعيين فني"، "رفض".

## Components

- Sidebar navigation (teal, brass indicator on the active item, icons outlined 1.5px stroke).
- KPI tile: label, big tabular number, small delta vs. yesterday with arrow, optional sparkline in brass.
- SLA timer chip: remaining time with state color (ok / at risk / breached) and a thin progress bar in brass.
- Status chips: pill, tinted background, colored text, always with a word.
- Data tables: 52px rows, sticky header in sand, zebra off, row hover in sand-100, actions at row end (left in RTL).
- Kanban board for tickets: columns New / Assigned / In progress / Awaiting parts / Done.
- Timeline/activity feed with avatar, action and time.
- QR scan sheet (mobile): full-screen camera frame with arch-shaped corners, result card slides up.
- Empty states: line illustration of an arch with a short sentence and one action.

## Do's and Don'ts

- Do design every screen in Arabic RTL first, with sidebar on the right and back arrows pointing right.
- Do keep brass to one or two accents per screen.
- Do show status as color plus words, with SLA time remaining in numbers.
- Do use realistic Arabic sample data (Egyptian and Gulf mall names, shop units like B-14, G-03).
- Don't use purple, neon, or gradients other than a subtle teal-to-darker-teal in the login hero.
- Don't use Eastern Arabic digits in tables or KPIs.
- Don't put text on brass smaller than 14px.
- Don't mix sharp and rounded corners in one view.
