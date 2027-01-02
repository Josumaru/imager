## Agent delegation (T3 Code)

Handle small, routine edits directly in the main thread. For multi-file, parallel,
research, or high-risk tasks, delegate using the role split below:

| Role | Provider / Model | Guidance |
|---|---|---|
| Orchestrator & planner | Antigravity `gemini-helium` (`high`; `xhigh` only for major design or hard bugs) | Primary decision-maker & synthesizer. Spread load across active accounts (`CC`, `JJ`, `JS1`–`JS3`, `JS1712`, `JS8953`). |
| Codebase Q&A & refactor | Antigravity `gemini-4-hydrogen` (`high`/`xhigh`) | Cross-file refactors and fallback when Helium quota is tight. |
| Parallel coder & reviewer | Claude `chisato` (DeepSeek V4.1 Flash, `high`/`max`) | Independent coding worker and default cross-family reviewer for Gemini-written diffs. |
| Escalation / hard bug | GitHub Copilot `auto` (Copilot Fusion, `balance`) | Call when stuck after 2 attempts or for final review of risky changes. |
| Fast mechanical coder | Devin `swe-2-flash-medium` | Boilerplate, docs, simple tests, or scoped lint/type fixes only. |
| High-volume worker | Codex `gpt-6-luna` (`low`/`medium`; `Main`, `JS1`–`JS4`, `JS6`) | Summarizing logs/outputs, extraction, or typo checks only — never architecture, debugging, or trading logic. |

- **Effort ladder**: default to `medium`/`high`; bump to `xhigh`/`max` only for initial complex design, failed retries, or final review.
- **Isolate parallel edits**: pass `isolation: "worktree"` whenever multiple delegates edit code concurrently.
- **Cross-family review**: review non-trivial diffs with a different model family from the author (e.g., Gemini writes → `chisato` or Copilot Fusion reviews).

## Slop-to-Gold rules (every rule has an enforcer)

Read [docs/architecture.md](docs/architecture.md) before changing module boundaries, [docs/plan.md](docs/plan.md) for current plan/progress/todo, and [.agents/skills/verify-imager/SKILL.md](.agents/skills/verify-imager/SKILL.md) before declaring work done.

Every correction becomes a deterministic check or type constraint — never just prose.

| rule | enforced by | since |
|---|---|---|
| Blood only; no Rust leftovers (`Cargo.toml`, `crates/`) | `./scripts/check-rules.sh` | 2027-01-01 |
| No removed `.imgpkg` files (`format.blood`, `pack.blood`, `install.blood`) | `./scripts/check-rules.sh` | 2027-01-01 |
| No `import ` syntax in `src/*.blood` (use full paths) | `blood check` + `./scripts/check-rules.sh` | 2027-01-01 |
| `src/model.blood` stays pure (no `Fs`/`Process`/`Env`/`Stdio`/`ui`) | Blood `needs {}` + `./scripts/check-rules.sh` | 2027-01-01 |
| Only `src/main.blood` may `provide { ui.WindowHost }` | `blood check` + `./scripts/check-rules.sh` | 2027-01-01 |
| No stale `ui.Border` or `v.text_styled` APIs | `blood check` + `./scripts/check-rules.sh` | 2027-01-01 |
| No stale `cargo` / `gtk4` / `imgpkg` claims in README/architecture/assets | `./scripts/check-rules.sh` | 2027-01-01 |
| No hardcoded `/home/` paths in `src/` or `assets/` | `./scripts/check-rules.sh` | 2027-01-01 |
| `.tar.gz`, `.deb`, `.zip` install/update, same-name package replacement, `PATH` symlink, rename, `set-cmd`, icon guard, idempotent `scan`, `uninstall`, `register-self` | `blood test` + `./scripts/verify-imager.sh` | 2027-01-01 |
| Reject control chars, bad cmd names, bad categories, traversal dir names, preserve icon on failed `set-icon` | `blood test` (`src/imager_tests.blood`) | 2027-01-01 |
| Never remove symlink not pointing to `exec_path` or dir outside `apps_dir` | `src/manager.blood` (`is_symlink_to`, `is_direct_child_dir`) | 2027-01-01 |

Judgment calls (keep tiny):
- **Do not split `docs/plan.md` into `TODO.md` + `PROGRESS.md`**: one status file prevents drift.
- **Do not weaken a verification check to make it pass**: fix the app or document the precondition in `.agents/skills/verify-imager/features/README.md`.
