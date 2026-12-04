# Qwen2.5 Coder 14B – Dreamrun bundle

A 14B coder for whole modules and multi-step changes.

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
llama-server -m "$HOME/.dream/models/qwen2.5-coder-14b-instruct-q4_k_m.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `Qwen/Qwen2.5-Coder-14B-Instruct-GGUF`
- Revision: `d0a692ef765eefbf2fabb130b3cb2e8917e3d225`
- File: `qwen2.5-coder-14b-instruct-q4_k_m.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 8.99 GB
- SHA256: `c1e659736d89ac1065fb495330fb824d94001974a4bfa78e7270e43476a8d940`

## Requirements

- Accelerators: nvidia-cuda, apple-metal, cpu
- RAM: at least 14 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 32 GB RAM
- VRAM: at least 13 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 11 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: apache-2.0
- Base model: Qwen/Qwen2.5-Coder-14B-Instruct
- Licence link: https://huggingface.co/Qwen/Qwen2.5-Coder-14B-Instruct/blob/aedcc2d42b622764e023cf882b6652e646b95671/LICENSE
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/Qwen/Qwen2.5-Coder-14B-Instruct-GGUF/blob/d0a692ef765eefbf2fabb130b3cb2e8917e3d225/qwen2.5-coder-14b-instruct-q4_k_m.gguf)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/Qwen/Qwen2.5-Coder-14B-Instruct-GGUF/blob/d0a692ef765eefbf2fabb130b3cb2e8917e3d225/qwen2.5-coder-14b-instruct-q4_k_m.gguf)
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 29 metadata entries, no embedded chat template (evidence: GGUF v3 · 29 metadata entries · template=none)
- checksum: passed – SHA256 of qwen2.5-coder-14b-instruct-q4_k_m.gguf from the LFS metadata (evidence: c1e659736d89ac1065fb495330fb824d94001974a4bfa78e7270e43476a8d940)
- license: passed – apache-2.0 – licence of the base model Qwen/Qwen2.5-Coder-14B-Instruct (evidence: https://huggingface.co/Qwen/Qwen2.5-Coder-14B-Instruct/blob/aedcc2d42b622764e023cf882b6652e646b95671/LICENSE)
- revision_pinned: passed – Revision d0a692ef765e pinned (evidence: https://huggingface.co/Qwen/Qwen2.5-Coder-14B-Instruct-GGUF/commit/d0a692ef765eefbf2fabb130b3cb2e8917e3d225)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
