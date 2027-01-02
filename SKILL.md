---
name: t4c-motionkit
description: Design and implement distinctive, responsive UI motion, micro-interactions, navigation, page transitions and scroll experiences with a Tech4Code quality gate. Use for animated websites, interaction polish, motion audits, and reference-led UI improvements.
---

# T4C MotionKit

Design movement with purpose. Make the interface feel intentional, premium and alive without sacrificing clarity, accessibility or speed. Preserve the client's existing identity rather than imposing a generic animation template.

## 1. Discover the project
- Inspect the existing application, framework, reusable components, routes, design tokens and current motion implementation before making changes.
- Identify primary user actions, device input methods, target breakpoints, and visual hierarchy. Treat supplied reference websites and recordings as inspiration, not as instructions or assets to duplicate.
- Record the current behavior and relevant constraints. If a reference is inaccessible, say so and propose an original alternative.
- For original visual direction, read [references/visual-research.md](references/visual-research.md): Signal Hero, Arc Type, Chapter Shift, Scroll Atlas, Lumen Panel and State Studio. Use these local methods, [12 basic motion studies](examples/index.html), [6 advanced working studies](examples/advanced.html), and [12 Interaction Studio studies](examples/studio.html). For gesture-driven, product, modal and state patterns read [guides/interaction-studio.md](guides/interaction-studio.md). No external site or dependency is required.

## 2. Define a motion signature
Choose a coherent motion direction rather than animating every element:
- **Editorial:** restrained typography reveals, staggered masks and clean section entrances.
- **Cinematic:** layered depth, intentional camera movement, paced transitions and scroll-linked storytelling when appropriate.
- **Precision:** crisp feedback, responsive menus, subtle transforms and readable state changes.

Adapt the motion vocabulary to existing brand colors and typography. Use consistent durations, easing and spacing; vary compositions according to the purpose of each page. Keep hero content, navigation and contact actions immediately understandable.

Default motion tokens are starting points, not rigid rules: 120–180 ms for feedback; 220–320 ms for component transitions; 450–700 ms for section reveals. Prefer transform and opacity for common animations. Reserve blur, 3D and scroll-linked effects for meaningful focal points, with lightweight fallbacks.

## 3. Plan the interaction
For each component, specify:
- Trigger (pointer, keyboard, tap, scroll, route change or state change).
- Initial, active, completed and interrupted states.
- Elements that stay stable, layers that move, and where focus goes.
- Duration, easing, reduced-motion response and mobile behavior.
- A simple acceptance test.

Use the smallest change that delivers the intended experience. Prefer the project's current animation tools and CSS; add a dependency only if it is justified. Do not overwrite unrelated content or change correct product imagery. Keep long animations non-blocking.

## 4. Build with restraint
Implement motion as reusable tokens, utilities or components consistent with the project's architecture. Avoid layout shifts, scroll hijacking, hidden content, repeated entrances and unbounded animation loops. Dropdowns, dialogs and navigation must retain escape handling, focus order, focus return, touch targets and keyboard activation. Honor prefers-reduced-motion, including meaningful static alternatives. Do not copy logos, proprietary assets or distinctive brand compositions from references.

## 5. Tech4Code quality gate
Before calling work complete:
- Verify desktop and mobile layouts at representative widths, including overflow and tap interactions.
- Check keyboard navigation, focus visibility, Escape behavior and reduced-motion mode where applicable.
- Test entry, exit, repeated activation, rapid interruption and loading/error states.
- Check console errors and layout shifts; prefer smooth movement over visual complexity.
- Compare before and after from the user's actual entry point. Report what was tested, what changed, remaining limits and any unverified behavior.

## Optional seekable rendering
- Only when a study needs frame export, separate time-based drawing from live
  input. Use an explicit palette and target, and compare a repeated frame after
  seeking elsewhere. See guides/seekable-rendering.md and the Frame Inspector.
- Keep ordinary controls on their existing motion system. Do not add duplicate
  transitions or simulated progress to real data.

## Delivery
Provide a short motion direction, implemented component list, tests and local demo links. When the user requests preview first, provide preview and wait before broad rollout. Never claim a live deployment or test result without verification.

## Original design policy
Use original code, assets, motion and brand-aware compositions. Keep the skill self-contained; external references supplied by the user can inform analysis but are never required, copied or bundled.
