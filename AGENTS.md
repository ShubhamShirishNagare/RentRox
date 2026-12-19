# Project notes

## Commit procedure (user-requested, every time)

When the user asks for the "commit command", do ALL of the following in order, and do not change any code. After each step, output one short status line to the user (e.g. "1/11 Build: passed", "4/11 Staged: 3 files") so progress is visible.

1. Run `npm run build`. If it fails, stop and tell the user the errors. Do not commit or push.
2. Run `git status` and show the list of changed and new files.
3. Check that no secrets are being committed: `.env` must be in `.gitignore`, and no API keys, tokens or real phone numbers/emails appear in the staged changes. If any are found, stop and tell the user.
4. Stage everything with `git add -A`.
5. Commit with message format `"<type>: <short summary>"` where type is one of feat, fix, style, content, seo, chore. Include 3-5 bullet lines in the body listing main files/features. Use the prompt name, e.g. `feat: homepage (Prompt 4)`. Include the Devin trailer.
6. Remote check: `git remote -v`. If no `origin`, run `git remote add origin https://github.com/ShubhamShirishNagare/RentRox.git`. If origin points elsewhere, stop and tell the user — do not change it.
7. Ensure branch is `main` (`git branch -M main` if needed).
8. Run `git push -u origin main`. If rejected because remote has commits, stop and tell the user. Never force push; never pull/rebase/merge without asking.
9. If push fails on authentication, stop and report the exact error. Never ask the user to paste a password/token.
10. Run `git log --oneline -5` and `git status` and show the output.
11. Do not create other branches or start the next task. Wait for the next instruction.

## Build / verify

- `npm run build` (Astro static output to `dist/`). Must pass with zero errors.
- Site is lead-gen only; all company facts live in `src/data/site.ts` as `[[PLACEHOLDER]]` values — never hard-code phone/email/address or invent facts.
