---
name: Lucas Spain
description: Visual reference for Lucas Spain’s software engineering portfolio.
colors:
  accent: '#243ac0'
  accent-strong: '#192b99'
  on-accent: '#fff'
  hero: '#1932ad'
  hero-text: '#fff'
  hero-muted: '#e1e7ff'
  signal: '#9cb4ff'
  signal-node: '#d8e2ff'
  diagram-wire: '#6478c8'
  page: '#f8f9fc'
  paper: '#fff'
  tint: '#eef1fa'
  text: '#141a30'
  muted: '#505970'
  line: '#d0d7e6'
  field-border: '#8994ad'
  error: '#9a2344'
  success: '#1d664c'
  accent-dark: '#a3b6ff'
  accent-strong-dark: '#d1dbff'
  on-accent-dark: '#14224f'
  hero-dark: '#182b80'
  hero-muted-dark: '#e0e6ff'
  signal-dark: '#a1b7ff'
  signal-node-dark: '#dce5ff'
  page-dark: '#101525'
  paper-dark: '#171d30'
  tint-dark: '#1d2642'
  text-dark: '#f1f4ff'
  muted-dark: '#b2bdd7'
  line-dark: '#343e58'
  field-border-dark: '#7886a6'
  error-dark: '#ff9fb4'
  success-dark: '#89e0c0'
typography:
  display:
    fontFamily: 'Rethink Sans Variable, system-ui, sans-serif'
    fontSize: 'clamp(3.8rem, 7.55vw, 6rem)'
    fontWeight: 720
    lineHeight: 0.98
    letterSpacing: '-0.024em'
  headline:
    fontFamily: 'Rethink Sans Variable, system-ui, sans-serif'
    fontSize: 'clamp(2.45rem, 5.6vw, 4rem)'
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: '-0.024em'
  title:
    fontFamily: 'Rethink Sans Variable, system-ui, sans-serif'
    fontSize: 'clamp(1.65rem, 2.9vw, 2.22rem)'
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: '-0.024em'
  body:
    fontFamily: 'Rethink Sans Variable, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: 'Rethink Sans Variable, system-ui, sans-serif'
    fontSize: '0.94rem'
    fontWeight: 680
    lineHeight: 1.55
rounded:
  monogram: '3px'
  filter: '0.2rem'
  submit: '0.22rem'
  field: '0.24rem'
  icon: '50%'
spacing:
  gutter: 'clamp(1.125rem, 4.7vw, 4.5rem)'
  section: 'clamp(4.1rem, 8vw, 7rem)'
  form-gap: '1.15rem'
components:
  masthead:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.text}'
    height: '4.5rem'
  theme-toggle:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.text}'
    rounded: '{rounded.icon}'
    size: '2.75rem'
  project-filter:
    backgroundColor: transparent
    textColor: '{colors.muted}'
    rounded: '{rounded.filter}'
    padding: '0.4rem 0.75rem'
    height: '2.75rem'
  project-filter-selected:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.on-accent}'
    rounded: '{rounded.filter}'
    padding: '0.4rem 0.75rem'
    height: '2.75rem'
  contact-field:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.text}'
    typography: '{typography.body}'
    rounded: '{rounded.field}'
    padding: '0.55rem 0.7rem'
    height: '2.8rem'
  contact-submit:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.on-accent}'
    rounded: '{rounded.submit}'
    padding: '0.5rem 1rem'
    height: '2.9rem'
  contact-submit-disabled:
    backgroundColor: '{colors.tint}'
    textColor: '{colors.muted}'
    rounded: '{rounded.submit}'
    padding: '0.5rem 1rem'
    height: '2.9rem'
  project-disclosure:
    textColor: '{colors.accent}'
    height: '2.75rem'
  routing-diagram:
    backgroundColor: '{colors.tint}'
    textColor: '{colors.text}'
---

# Design System for Lucas Spain

## Overview

The portfolio uses a cobalt opening, cool neutral surfaces, and Rethink Sans throughout. Converging lines recur behind the portrait and in the Unified Dealer Assistant diagram.

The white-sweater portrait is Lucas’s original photo from `lucasspain13/personal-site` at `1b4fa49`. The hero applies grayscale and reduced contrast in CSS. The social preview uses the original color PNG.

## Colors

`src/app.css` defines the shared variables and their dark theme values. Page is the default surface, paper backs the masthead and form fields, and tint marks Experience and the routing diagram. Accent marks selected controls and interactive states. Hero, hero text, and signal colors form a separate set for the opening. Error and success are reserved for form feedback.

## Typography

The display size is for the name. The role uses balanced wrapping and drops to `1rem` at `22rem`. Section headings use the headline scale, and project titles use the title scale with a larger size for the lead project. Body copy is capped at `70ch`, with the hero’s two focus bullets at `40ch`. The experience dates use tabular figures.

## Layout

The shared content width is capped at `76rem` with fluid side gutters and section spacing. The hero background runs full width. At `62rem` the hero art gets more room, and at `45rem` the hero and project columns stack. Experience and Contact stack at `52rem`.

At `40rem` the masthead switches to Menu and the footer’s Back to top link takes over from the floating button. The lead project title scales down at `35rem`. At `31rem` the experience metadata and paired form fields move to one column. At `23.75rem` the four project filters form a two-by-two grid and the speech recognition flow stacks with downward arrows.

## Elevation & Depth

Surface color and one-pixel rules separate content. The hero layers signal paths behind the portrait.

## Shapes

Sections, project rows, and diagrams have square corners. The monogram, filters, and form controls have small corner radii. The theme and scroll-to-top buttons are circular.

## Components

- The sticky masthead keeps the monogram and theme toggle visible when navigation collapses. Escape closes Menu and returns focus to its button.
- Work filters mark the active category with an accent fill. The Unified Dealer Assistant leads with a diagram of Sales and Aftermarket feeding one assistant for dealer applications. Featured products show bullets directly. The broader index shows a short summary and any links up front. Longer technical details open in place, with a plus that rotates 45 degrees.
- Contact fields retain visible labels. Invalid fields pair a border change with an inline message. The submit button uses a muted fill while disabled.
- Keyboard focus uses a `2px` outline with a `4px` offset, switching to white on the hero. Anchor navigation scrolls immediately and clears the sticky masthead. Reduced motion disables the disclosure animation.
