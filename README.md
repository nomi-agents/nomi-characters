# nomi-agents/nomi-characters

Official standalone repository for Nomi desktop character plugins and starter templates.

## Zero-Conflict PR Layout

- `plugins/<id>/` — One directory per character plugin (no `dist/` committed in Git; CI builds & publishes automatically).
- `templates/` — Three runnable starter templates (`static`, `sprite`, `rive`).
- `sources/rive-nomi-complete/` — Rive source rig and artwork layers.
- `scripts/` — Zero-dependency `init.mjs`, `validate.mjs`, `pack.mjs`, `build-catalog.mjs`, and `gen-voice.py`.

See [CONTRIBUTING.md](./CONTRIBUTING.md) to submit your own character via PR!
