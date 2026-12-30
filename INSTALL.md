# Install T4C MotionKit on supported AI platforms

There is only one original skill, with 30 local studies and no third-party services, code or runtime dependency. Choose the installation method for your tool. The skill does not need API keys or network access after you have the package.

## Quick start — choose your platform

| Platform | Local folder / upload | Invocation |
| --- | --- | --- |
| ChatGPT desktop / Codex | `~/.agents/skills/t4c-motionkit/` (current standard); existing Codex installations may use `~/.codex/skills/t4c-motionkit/` | Select the skill in Skills / @ picker, or use `$t4c-motionkit` in Codex CLI or IDE |
| Google Antigravity | `~/.gemini/config/skills/t4c-motionkit/` | `/t4c-motionkit` or ask for the skill by name |
| Claude Code | `~/.claude/skills/t4c-motionkit/` | `/t4c-motionkit` or ask for the skill by name |
| Claude AI | Upload the unmodified [portable skill ZIP](dist/t4c-motionkit.zip) through the Skills area when available | Enable the skill; ask Claude to use T4C MotionKit |
| ChatGPT web/mobile | Import a skill if the account/workspace offers that feature, or attach the core instructions and relevant supporting guide | Ask ChatGPT to use the attached MotionKit guidance |
| Other AI assistants | Attach the files if supported; otherwise paste the [portable prompt](PORTABLE-PROMPT.md) | Request the relevant workflow and target file/output |

Not every AI product supports custom skills, ZIP files, code execution, browser rendering, or persistent storage. Uploading instructions alone does not install an executable feature in a text-only assistant. Availability and UI labels may vary by plan/app version. Never claim a skill has been activated until the tool identifies it.

## Local installation

Choose **one** location for each tool. If multiple tools support the shared `~/.agents/skills/` directory, a single copy can be reused rather than duplicated. Copy the contents of the extracted `t4c-motionkit` folder into a folder named exactly `t4c-motionkit`. Preserve relative directories.

For a convenient local setup using the GitHub checkout, either clone directly into the chosen folder or export the lean ZIP and extract it in the selected skill folder. Do not overwrite an unrelated existing skill. Restart the tool or open a new chat when the picker has not refreshed.

## Verify

1. Confirm `SKILL.md` is at the top of the folder and has `name: t4c-motionkit`.
2. Open the AI tool's skill picker and select MotionKit, when supported.
3. Try the prompt: "Use T4C MotionKit to create an original responsive hero and dropdown. Keep my existing brand, support keyboard and reduced motion, and show a working preview before changing the project."
4. Check the agent used the local guidance, opened the relevant demo if possible, and reported what it actually tested.
5. If no native picker is available, use the portable prompt. Do not send unrelated private project files to an external service.

## Update

Pull the latest revision into the **GitHub checkout** and run the local exporter if you are maintaining your own copy. Re-extract the new ZIP or update a previously installed folder only when you intend to replace that same skill. No automatic updater is bundled.

## Portable export

From this repository in PowerShell, run:

```powershell
./scripts/export-skill.ps1
```

The script writes `dist/t4c-motionkit.zip` with the full core skill, guides, references, local HTML/CSS/JS demos, original logo files, and fallback prompt. It deliberately excludes Git history, media screenshots, and large demo video files. The repo remains private; no files are uploaded to another platform by the exporter.
