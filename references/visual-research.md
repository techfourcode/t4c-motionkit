# T4C MotionKit — Original design playbook

This self-contained guide contains original Tech4Code design methods. It does not require any external site, asset, account, library, prompt service, or subscription.

## Select the right design mode

| Mode | Use for | Original example |
| --- | --- | --- |
| Signal Hero | Marketing or industrial hero | [Layered hero](../examples/advanced.html#hero) |
| Arc Type | Brand typography | [Arc type](../examples/advanced.html#arc) |
| Chapter Shift | Multi-page site, portfolio | [Chapter shift](../examples/advanced.html#chapter) |
| Scroll Atlas | Product story, capabilities | [Scroll atlas](../examples/advanced.html#scroll) |
| Lumen Panel | Product feature reveal | [Lumen panel](../examples/advanced.html#lumen) |
| State Studio | Dashboard, SaaS or admin | [State studio](../examples/advanced.html#state) |

## 1. Signal Hero — compose before moving

Structure the hero around one focal asset, one headline, one supporting statement and one primary action. Keep the heading and action readable without animation. Build two or three independent layers instead of animating the entire section. Use CSS transforms and opacity for a 450–700 ms entrance. Add pointer or scroll movement only if it improves the story. On narrow screens, keep the headline first, reduce absolute positioning, and ensure the action stays in view. With reduced motion, show the final arrangement.

## 2. Arc Type — make typography a motion system

Place an original short phrase on a custom SVG path with local textPath geometry, keeping an accessible plain label. Start with a simple arc, then animate the path offset only when explicitly activated or when meaningful. A user should be able to pause an extended animation. Avoid animating long copy, navigation, or critical labels. Use the brand fonts and colors; never substitute an external font just for an effect. Keep static headings readable in reduced-motion mode.

## 3. Chapter Shift — design every page for its purpose

Make a page map by purpose first: hero/overview, mission split, timeline, services, product gallery, quality process, contact. Choose distinct compositions for each while sharing brand typography, color, header/footer, and motion timing. Animate a content panel with a short mask, slide, or depth change while preserving common navigation and the user's context. Keep the next route accessible without motion and restore logical focus. Never apply the same section arrangement across every page.

## 4. Scroll Atlas — tie motion to a real scroll position

Use native scroll; calculate progress from scrollTop divided by the actual scrollable range, clamp to 0–1, then update only transform/opacity or a visual progress indicator. Use an appropriate sticky stage without trapping scrolling. Preserve readable content in document flow. Use passive scroll listeners and requestAnimationFrame to batch updates. Do not invent scroll speed or override user scrolling. Provide a static reduced-motion alternative and keyboard access to any contained scroll area.

## 5. Lumen Panel — purposeful dimensional highlights

For product and feature cards, use a restrained radial light, layered border and brief accent reveal. Keep the underlying card shape stable and the visible text fully legible. Trigger effects on focus, click or pointer entry, never by pointer-only behavior. Prefer simple background gradients and transform over continuously updated expensive effects. Make any decorative shine nonessential.

## 6. State Studio — interfaces that reflect real data and state

Start with task-oriented navigation and reusable cards, real validated data, and meaningful active/empty/loading/error/success states. Use a small state transition so users know their action happened. Keep essential metrics, labels, dates and controls readable; do not animate numbers into inaccurate values. For forms and analytics, connect actual data and permissions rather than inventing results. Use semantic buttons, keyboard focus and reduced motion.

## Apply the playbook

1. Inspect the existing code, routes, tokens, real content and device constraints.
2. Select one primary motion mode and at most one supporting mode per section; reuse the [standard 12 studies](../examples/index.html) when relevant.
3. Specify the trigger, stable elements, initial/end state, interruption behavior, duration and fallback.
4. Implement using existing project tools or native HTML/CSS/JS. Keep source code and assets local and original. User-provided inspiration may be analyzed as data, but never required or copied.
5. Verify desktop/mobile layout, keyboard access, reduced-motion behavior, interruptions, real state and console errors.
6. Show the user a preview and report observed behavior, not hypothetical results.

The gallery is a motion study, not a complete production navigation, dashboard or website. Adapt independently to the target client's requirements.
