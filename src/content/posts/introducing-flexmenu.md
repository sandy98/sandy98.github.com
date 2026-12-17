---
title: "Introducing FlexMenu: Responsive Navigation as Native Web Components"
subtitle: "A zero-dependency menu library that adapts automatically between desktop and mobile screens."
description: "Introducing FlexMenu — a native Web Component library for responsive navigation bars, nested dropdowns, and Shadow DOM color theming, with live interactive documentation now published on GitHub Pages."
pubDate: 2026-12-15T11:00:00Z
category: "web-components"
tags: ["flexmenu", "web-components", "javascript", "shadow-dom", "ui"]
featured: true
docsUrl: "https://sandy98.github.io/flexmenu"
docsLabel: "Open Live Docs & Demo"
repoUrl: "https://github.com/sandy98/flexmenu"
---

Navigation menus are one of the most repeated pieces of UI on the web—and yet wiring up a bar that feels natural on a wide desktop viewport and gracefully collapses into a hamburger menu on mobile still tends to pull in a heavy framework or brittle CSS overrides.

**[FlexMenu](https://sandy98.github.io/flexmenu)** solves that with **native, zero-dependency Web Components**. Its complete interactive documentation and live component demos are now live at **[sandy98.github.io/flexmenu](https://sandy98.github.io/flexmenu)**.

## Drop it in with one ES module

Because FlexMenu uses standard Custom Elements and ES modules, it works in plain HTML, Astro, React, Vue, or any other stack without a build step:

```html
<script src="https://unpkg.com/@esavoretti/flexmenu" type="module"></script>
```

Or install locally via npm:

```bash
npm install @esavoretti/flexmenu
```

Loading `flexmenu.js` registers the entire suite of custom elements automatically and also exports their classes if you want to extend them programmatically.

## Declarative, responsive markup

Compose your navigation structure with semantic tags—`<flex-menu>` handles switching between a horizontal desktop layout and a portrait hamburger menu on its own:

```html
<flex-menu bg-color="steelblue" fg-color="aliceblue" sel-color="aqua">
  <menu-item href="#home" use-default-handler>Home</menu-item>
  <menu-list menu-title="Documentation">
    <menu-item href="#getting-started">Getting Started</menu-item>
    <menu-separator></menu-separator>
    <menu-item href="#color-label">Color Label</menu-item>
    <menu-item href="#menu-item">Menu Item</menu-item>
    <menu-item href="#menu-list">Menu List</menu-item>
    <menu-item href="#flex-menu">Flexible Menu</menu-item>
  </menu-list>
  <menu-item href="#about">About</menu-item>
</flex-menu>
```

## Key building blocks

- **`<flex-menu>`** — Top-level responsive bar orchestrating `<main-menu>` and `<hamburger-button>`.
- **`<main-menu>`** — Orientation-aware `<nav>` container that flips cleanly between landscape rows and portrait columns.
- **`<menu-list>` & `<menu-separator>`** — Dropdowns and nested submenus with clean dividers.
- **`<menu-item>`** — Clickable navigation entries with hover/selected states and custom events.
- **`<color-label>`** — Foundational presentational element great for logos or branding slots.
- **`<hamburger-button>`** — Animated three-bar toggle button on portrait screens.

## Consistent theming across Shadow DOM (`ColorMixin`)

Every component in FlexMenu shares an internal `ColorMixin` pipeline. Setting `fg-color`, `bg-color`, or `sel-color` (either as HTML attributes, DOM properties, or CSS custom properties `--fg-color`, `--bg-color`, `--sel-color`) on `<flex-menu>` cascades smoothly through Shadow DOM boundaries to all nested items—while still letting individual items override their own colors when needed.

## Try the interactive docs

Explore every component, attribute, DOM property, and live interactive example on the documentation site at **[sandy98.github.io/flexmenu](https://sandy98.github.io/flexmenu)**, or inspect the source at **[github.com/sandy98/flexmenu](https://github.com/sandy98/flexmenu)**.
