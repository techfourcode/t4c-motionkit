# T4C MotionKit Interaction Studio

These twelve original, live studies extend the basic and advanced galleries. [Open the studio](../examples/studio.html). Use them selectively within the existing project's design tokens and components.

| Study | Pattern | Interaction | Implementation direction |
| --- | --- | --- | --- |
| 19 | PRODUCT LENS | 3d configurator | Rotate a dimensional product and change its finish with native controls. |
| 20 | MAGNETIC CTA | pointer motion | Subtle pointer attraction while the real hit target remains stable. |
| 21 | KINETIC GLYPHS | type motion | Staggered glyph movement with one readable accessible phrase. |
| 22 | FROSTED LENS | glass effect | Move a frosted lens over a patterned scene, with legible fixed text. |
| 23 | PORTAL EXPAND | shared element | Expand an anchored feature tile into an immersive detail panel. |
| 24 | SCROLL CHAPTERS | scroll story | A native scroll area updates chapter focus and progress against real scroll position. |
| 25 | WIPE COMPARE | image comparison | Direct range control reveals an alternate image treatment without blocking content. |
| 26 | PULSE DOCK | focus motion | Keyboard and pointer selection emphasize neighboring tool icons. |
| 27 | SWIPE DECK | gesture control | Swipe or use keyboard-friendly controls to navigate a three-card deck. |
| 28 | FOLD ACCORDION | content motion | Native disclosure panels expand and close while preserving logical reading order. |
| 29 | COMMAND SHEET | dialog motion | Accessible modal with Escape, focus return, and a finite entrance reveal. |
| 30 | STATE TIMELINE | workflow states | A clear stepper moves across real local demo stages, never inventing completion. |

## Production adaptations
- Separate decorative pointer movement from stable hit targets. Always preserve keyboard and touch controls.
- Use native range inputs, real scroll position, disclosure elements and modal focus handling rather than faking interaction.
- Product configuration must use actual supported variants, not arbitrary generated specifications. Image-comparison controls must show genuine before/after assets.
- Scope finite motion to transitions and states; do not hide essential information, hijack scroll, or impose decorative effects on every page.
- Test desktop, mobile, pointer and keyboard, reduced motion, interrupted transitions, and state consistency. Treat the study content as illustrative, not live application data.
