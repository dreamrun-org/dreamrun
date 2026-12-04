# Gemma 2 27B IT – Dreamrun bundle

Google’s 27B model for demanding dialogue.

## Files

| File | Purpose |
|---|---|
| `dream.yaml` | Manifest: code repo, model revision, runtime, hardware, verification checks |
| `README.md` | This document |
| `start.sh` | macOS/Linux: checks memory and disk, resumes the download, verifies SHA256, starts the server, waits for the health check |
| `start.ps1` | Windows: same steps as `start.sh` |
| `docker-compose.yml` | Container definition for the runtime, including a health check |

## Start

```bash
./start.sh
```

```powershell
.\start.ps1
```

The scripts check that Docker is installed and running. On Apple Silicon they prefer a native
`llama-server` (Homebrew: `brew install llama.cpp`), because Docker on macOS has no Metal access;
set `DREAM_ALLOW_DOCKER=1` to force Docker. A cancelled download resumes from the `.part` file.
The scripts then wait for the health check and print the local address.
Set `DREAM_PORT` to change the port (default `8080`); the ambient `PORT` variable is ignored.

### Without Docker

Install llama.cpp with `brew install llama.cpp` (macOS) or from the releases page, then run:

```bash
llama-server -m "$HOME/.dream/models/gemma-2-27b-it-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/gemma-2-27b-it-GGUF`
- Revision: `a8874ad70a9d2ce99d6d41c25920b11bb330aecd`
- File: `gemma-2-27b-it-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 15.5 GB
- SHA256: `503a87ab47c9e7fb27545ec8592b4dc4493538bd47b397ceb3197e10a0370d23`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 22 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 32 GB RAM
- VRAM: at least 22 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 18 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: gemma
- Base model: google/gemma-2-27b-it
- Licence link: https://ai.google.dev/gemma/terms
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/gemma-2-27b-it-GGUF/blob/a8874ad70a9d2ce99d6d41c25920b11bb330aecd/gemma-2-27b-it-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 33 metadata entries, no embedded chat template (evidence: GGUF v3 · 33 metadata entries · template=none)
- checksum: passed – SHA256 of gemma-2-27b-it-Q4_K_M.gguf from the LFS metadata (evidence: 503a87ab47c9e7fb27545ec8592b4dc4493538bd47b397ceb3197e10a0370d23)
- license: passed – gemma – licence of the base model google/gemma-2-27b-it (evidence: https://ai.google.dev/gemma/terms)
- revision_pinned: passed – Revision a8874ad70a9d pinned (evidence: https://huggingface.co/bartowski/gemma-2-27b-it-GGUF/commit/a8874ad70a9d2ce99d6d41c25920b11bb330aecd)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
