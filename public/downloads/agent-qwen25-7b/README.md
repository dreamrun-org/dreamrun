# Qwen 2.5 7B Agent – Dreamrun bundle

All-rounder for agents with reliable function calls.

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
llama-server -m "$HOME/.dream/models/qwen2.5-7b-instruct-q4_k_m-00001-of-00002.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `Qwen/Qwen2.5-7B-Instruct-GGUF`
- Revision: `bb5d59e06d9551d752d08b292a50eb208b07ab1f`
- File: `qwen2.5-7b-instruct-q4_k_m-00001-of-00002.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 4.36 GB
- SHA256: `dfce12e3862a5283ccfb88221b48480e58745165de856439950d0f22590580db`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 7 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 7 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: apache-2.0
- Base model: Qwen/Qwen2.5-7B-Instruct
- Licence link: https://huggingface.co/Qwen/Qwen2.5-7B-Instruct/blob/a09a35458c702b33eeacc393d103063234e8bc28/LICENSE
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/Qwen/Qwen2.5-7B-Instruct-GGUF/blob/bb5d59e06d9551d752d08b292a50eb208b07ab1f/qwen2.5-7b-instruct-q4_k_m-00001-of-00002.gguf)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/Qwen/Qwen2.5-7B-Instruct-GGUF/blob/bb5d59e06d9551d752d08b292a50eb208b07ab1f/qwen2.5-7b-instruct-q4_k_m-00001-of-00002.gguf)
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 29 metadata entries, no embedded chat template (evidence: GGUF v3 · 29 metadata entries · template=none)
- checksum: passed – SHA256 of qwen2.5-7b-instruct-q4_k_m-00001-of-00002.gguf from the LFS metadata (evidence: dfce12e3862a5283ccfb88221b48480e58745165de856439950d0f22590580db)
- license: passed – apache-2.0 – licence of the base model Qwen/Qwen2.5-7B-Instruct (evidence: https://huggingface.co/Qwen/Qwen2.5-7B-Instruct/blob/a09a35458c702b33eeacc393d103063234e8bc28/LICENSE)
- revision_pinned: passed – Revision bb5d59e06d95 pinned (evidence: https://huggingface.co/Qwen/Qwen2.5-7B-Instruct-GGUF/commit/bb5d59e06d9551d752d08b292a50eb208b07ab1f)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
