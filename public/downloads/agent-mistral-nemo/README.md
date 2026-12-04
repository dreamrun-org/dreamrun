# Mistral Nemo 12B – Dreamrun bundle

A 12B model with long context for context-heavy agents.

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
llama-server -m "$HOME/.dream/models/Mistral-Nemo-Instruct-2407-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/Mistral-Nemo-Instruct-2407-GGUF`
- Revision: `a2dd64a0a76ea1bdb2bb6ab6fa5496b003c7c908`
- File: `Mistral-Nemo-Instruct-2407-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 6.96 GB
- SHA256: `7c1a10d202d8788dbe5628dc962254d10654c853cae6aaeca0618f05490d4a46`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 11 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 10 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 9 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: apache-2.0
- Base model: mistralai/Mistral-Nemo-Instruct-2407
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/Mistral-Nemo-Instruct-2407-GGUF/blob/a2dd64a0a76ea1bdb2bb6ab6fa5496b003c7c908/Mistral-Nemo-Instruct-2407-Q4_K_M.gguf)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/bartowski/Mistral-Nemo-Instruct-2407-GGUF/blob/a2dd64a0a76ea1bdb2bb6ab6fa5496b003c7c908/Mistral-Nemo-Instruct-2407-Q4_K_M.gguf)
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 44 metadata entries, no embedded chat template (evidence: GGUF v3 · 44 metadata entries · template=none)
- checksum: passed – SHA256 of Mistral-Nemo-Instruct-2407-Q4_K_M.gguf from the LFS metadata (evidence: 7c1a10d202d8788dbe5628dc962254d10654c853cae6aaeca0618f05490d4a46)
- license: passed – apache-2.0 – licence of the base model mistralai/Mistral-Nemo-Instruct-2407 (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision a2dd64a0a76e pinned (evidence: https://huggingface.co/bartowski/Mistral-Nemo-Instruct-2407-GGUF/commit/a2dd64a0a76ea1bdb2bb6ab6fa5496b003c7c908)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
