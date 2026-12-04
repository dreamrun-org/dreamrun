# Gemma Klein – Dreamrun bundle

Google’s small model, pleasant in German – licence with terms of use.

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
llama-server -m "$HOME/.dream/models/gemma-2-2b-it-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/gemma-2-2b-it-GGUF`
- Revision: `855f67caed130e1befc571b52bd181be2e858883`
- File: `gemma-2-2b-it-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 1.71 GB
- SHA256: `e0aee85060f168f0f2d8473d7ea41ce2f3230c1bc1374847505ea599288a7787`

## Requirements

- Accelerators: cpu, apple-metal, nvidia-cuda
- RAM: at least 4 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 3 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 4 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: gemma
- Base model: google/gemma-2-2b-it
- Licence link: https://ai.google.dev/gemma/terms
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/gemma-2-2b-it-GGUF/blob/855f67caed130e1befc571b52bd181be2e858883/gemma-2-2b-it-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 39 metadata entries, no embedded chat template (evidence: GGUF v3 · 39 metadata entries · template=none)
- checksum: passed – SHA256 of gemma-2-2b-it-Q4_K_M.gguf from the LFS metadata (evidence: e0aee85060f168f0f2d8473d7ea41ce2f3230c1bc1374847505ea599288a7787)
- license: passed – gemma – licence of the base model google/gemma-2-2b-it (evidence: https://ai.google.dev/gemma/terms)
- revision_pinned: passed – Revision 855f67caed13 pinned (evidence: https://huggingface.co/bartowski/gemma-2-2b-it-GGUF/commit/855f67caed130e1befc571b52bd181be2e858883)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
