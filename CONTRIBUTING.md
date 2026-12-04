# Contributing to Dreamrun

Thanks for helping. Dreamrun is a catalogue, so accuracy matters more than volume: a stack that is
documented honestly is worth more than ten entries with guessed numbers.

## Ways to contribute

- **Report a run.** Use the *Runs on my device* issue form. Include OS, chip or GPU, RAM, VRAM, the
  result and tokens per second if you have them.
- **Submit a stack.** Use the *Submit a stack* issue form. A maintainer reviews the model licence,
  pins the revision and runs the verification.
- **Fix a page or a script.** Pull requests for the site, the bundles or the documentation are
  welcome.
- **Improve a manifest.** If a stack's runtime, context size or hardware requirement is wrong, open
  an issue with the evidence (log output, model card, repository file).

## Pull requests

1. Fork the repository and create a branch.
2. Keep the change focused. Do not reformat files you did not otherwise touch.
3. Run the checks locally:
   ```bash
   ./node_modules/.bin/tsc --noEmit
   node scripts/check-i18n.mjs
   node scripts/validate-manifests.mjs
   bun run build
   ```
4. If you change a manifest or a start script, also run `node scripts/generate-bundles.mjs` and include
   the regenerated bundle files in `public/downloads/`.
5. Describe what you changed and which evidence supports it. Screenshots help for UI changes.

Pull requests that only regenerate verification data are produced by the weekly workflow; do not edit
`data/stacks.json` by hand for model facts.

## Verification rules

- A check may only be `passed` when it carries evidence: a URL or a raw value that a reader can
  inspect.
- Memory values are computed, never measured: minimum free RAM is
  `ceil(weights in GB × 1.35 + 1)`, recommended device RAM is the next 8/16/32/64 GB step above
  `minimum + 4`.
- Commercial use is `yes`, `yes_with_conditions`, `no` or `check`. When in doubt, use `check` and link
  the licence text. Never mark a non-commercial or research-only licence as commercial.
- Licence links point to a fixed commit, not to a moving branch, whenever the licence lives in the
  model repository.

## Text and translations

Every visible string exists in `locales/de.json` and `locales/en.json`. German uses a comma as the
decimal separator (`4,26 GB`), English a dot (`4.26 GB`). English pages must not contain German
words. Technical check details in the manifest are English; the website translates the display.

## Code of conduct

Participation is governed by [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Report unacceptable behaviour
to the address in that document.

## Security

Do not open a public issue for a vulnerability. Follow [SECURITY.md](SECURITY.md).
