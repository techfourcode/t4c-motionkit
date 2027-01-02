<p align="center"><img src="assets/logo.svg" width="820" alt="T4C MotionKit logo"></p>

**Motion that makes interfaces feel alive — by Tech4Code.**

An original Tech4Code motion design skill and growing collection of working UI interaction studies. Adapt the patterns to your existing framework, brand, and design tokens.

## Watch the motion demo

[![T4C MotionKit animated demo preview](assets/motion-preview.gif)](assets/T4C-MotionKit-Demo.mp4)

[Watch or download the full demo MP4](assets/T4C-MotionKit-Demo.mp4) — 33 seconds, Full HD (1920×1080), 30 fps, silent recording of the first 18 interactive UI studies in both monochrome themes.

## Explore the motion library

[Open the interactive gallery source](examples/index.html) · [Motion pattern guide](guides/motion-patterns.md) · [AI skill](SKILL.md)

Clone or download this repository, then open `examples/index.html` in your browser. All 12 studies are interactive, with no build step or external dependencies.

![T4C MotionKit desktop motion gallery screenshot](assets/motion-gallery.png)

| Study | Motion signature | Duration |
| --- | --- | --- |
| Fluid dropdown | Precision | 320 ms |
| Perspective stack | Cinematic | 650 ms |
| Masked type reveal | Editorial | 650 ms |
| Orbit menu | Precision | 380 ms |
| Shutter switch | Cinematic | 700 ms |
| Scroll story | Editorial | 550 ms |
| Success pulse | Precision | 280 ms |
| Card glide | Cinematic | 580 ms |
| Split headline | Editorial | 620 ms |
| Segment switch | Precision | 220 ms |
| Focus orbit | Cinematic | 680 ms |
| Progress reveal | Editorial | 750 ms |

[Mobile screenshot](assets/motion-mobile.png) · [Original vector logo](assets/logo.svg)

**Verified:** desktop and 390px mobile layout, pattern filtering, toggle interactions, Escape handling, reduced-motion mode, and no browser script errors. These are original visual studies, not an exhaustive collection or drop-in production components.

## Advanced motion lab

[Open the six advanced studies](examples/advanced.html) · [Original design playbook](references/visual-research.md)

Explore Signal Hero, Arc Type, Chapter Shift, Scroll Atlas, Lumen Panel and State Studio. All 30 original studies work locally with native HTML, CSS and JavaScript. The entire gallery is monochrome, including both logo variants and demonstration visuals. Use White or Black in the header to switch the background.

[Black gallery screenshot](assets/motion-gallery-black.png) · [Black advanced screenshot](assets/advanced-gallery-black.png)

![Advanced motion lab screenshot](assets/advanced-gallery.png)

[Advanced mobile screenshot](assets/advanced-mobile.png)

## Interaction Studio — 12 more original patterns

[Open Interaction Studio](examples/studio.html) · [Implementation guide](guides/interaction-studio.md)

![Interaction Studio screenshot](assets/studio-gallery.png)

[Black Studio screenshot](assets/studio-gallery-black.png) · [Mobile Studio screenshot](assets/studio-mobile.png)

## Optional frame inspector

[Open the seekable state study](examples/frame-inspector.html) and
[read the rendering contract](guides/seekable-rendering.md). One timeline drives
a clearly labelled transfer illustration. Play, scrub, switch monochrome
palettes, or save the current PNG frame. This is not a video encoder.

Run the deterministic drawing-command checks with `node --test scripts/test-frame-inspector.cjs`. Browser pixel
comparison and encoded-video checks remain separate validation steps.

## What it covers
- Editorial reveals, cinematic scroll experiences and precision micro-interactions
- Navigation, dropdowns, hover/touch feedback, page transitions and state changes
- Brand-aware motion direction and reusable timing tokens
- Desktop/mobile, keyboard, reduced-motion and performance checks

## Install on multiple AI platforms

[Cross-platform installation](INSTALL.md) · [Download portable skill ZIP](dist/t4c-motionkit.zip) · [Fallback prompt](PORTABLE-PROMPT.md)

One original skill, 30 working studies. Use with ChatGPT/Codex, Antigravity, Claude Code and Claude AI where custom skills are supported; use the fallback instructions elsewhere. The portable ZIP contains the required local resources and does not require GitHub access after download.

## Install globally (Windows PowerShell)

This is a public MIT-licensed repository. Clone or download it without needing repository access. Use a new destination; do not overwrite another skill.

### Codex
```powershell
git clone https://github.com/techfourcode/t4c-motionkit.git "$HOME/.codex/skills/t4c-motionkit"
```

Start a new Codex conversation and invoke `$t4c-motionkit`.

### Google Antigravity
```powershell
git clone https://github.com/techfourcode/t4c-motionkit.git "$HOME/.gemini/config/skills/t4c-motionkit"
```

Start a new conversation and use `/t4c-motionkit` or ask the agent to use T4C MotionKit.

### Claude Code

Use the portable ZIP folder in `~/.claude/skills/t4c-motionkit/` and invoke `/t4c-motionkit`.

### Project-only installation

Copy `SKILL.md`, `references/`, `guides/`, `examples/` and `assets/` into `.agents/skills/t4c-motionkit/` at the project's root, then commit those files to the project repository. This avoids a nested Git repository.

## Example prompt

> Use T4C MotionKit to improve navigation, scroll reveals and page transitions. Choose a cinematic motion signature that matches my brand, preserve existing content and imagery, and test desktop, mobile and reduced-motion behavior. Show a preview before broader rollout.

## Updating

Run `git pull` in the cloned skill directory when you want the latest revision. No automatic updater or external execution is included.

## Original design

T4C MotionKit is an independently authored, self-contained Tech4Code workflow. No third-party assets, source code, external reference links or dependencies are bundled.

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 Tech4Code.

## Versioned distributions

- GitHub Release: download the portable skill ZIP for installation without npm.
- GitHub Packages: `@techfourcode/t4c-motionkit` is a versioned distribution of the same original skill, including the galleries, guides and MIT license.
- Registry downloads use GitHub Packages authentication. Configure your existing GitHub Packages access locally, then run:

  ```sh
  npm install @techfourcode/t4c-motionkit@1.0.0 --registry=https://npm.pkg.github.com
  ```

Copy the package's skill files from `node_modules/@techfourcode/t4c-motionkit/` to your supported tool's skill folder as described in [INSTALL.md](INSTALL.md). Installing the package does not execute any scripts or activate an AI tool automatically.