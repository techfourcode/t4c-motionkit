# Motion pattern guide

These 12 studies are independently implemented, not copied from another library. Open `examples/index.html` in a browser; no build step or dependencies required.

| Pattern | Trigger | Stable layer | Movement | Duration |
|---|---|---|---|---|
| Fluid dropdown | Button, Escape | Navigation row | Translate + fade | 320 ms |
| Perspective stack | Button | Central card content | Layer transforms | 650 ms |
| Masked type reveal | Replay button | Text container | Staggered clipped translation | 650 ms |
| Orbit menu | Button | Central command | Radial transforms | 380 ms |
| Shutter switch | Button | Screen frame | Panel translation | 700 ms |
| Scroll story | Button | Content track | Staggered translations | 550 ms |
| Success pulse | Button | Button bounds | State + pulse | 280 ms |
| Card glide | Button | Carousel viewport | Horizontal translation | 580 ms |
| Split headline | Button | Text container | Type translation | 620 ms |
| Segment switch | Button | Segmented control | Indicator slide | 220 ms |
| Focus orbit | Button | Object stage | 3D rotation | 680 ms |
| Progress reveal | Button | Content frame | Progress and crossfade | 750 ms |

Use the gallery as a working reference for building new interactions. The dropdown is a visual study, not a complete production navigation; integrate real links and focus behavior in the target app. The demos honor reduced motion and render at narrow and wide screen widths. All controls use native buttons. No external scripts or assets.

For implementation, read [SKILL.md](../SKILL.md).
