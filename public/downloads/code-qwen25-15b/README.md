# Qwen2.5 Coder 1.5B – Dreamrun bundle

A 1.5B coder for fast autocomplete suggestions without a GPU.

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
llama-server -m "$HOME/.dream/models/qwen2.5-coder-1.5b-instruct-q4_k_m.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `Qwen/Qwen2.5-Coder-1.5B-Instruct-GGUF`
- Revision: `f86cb2c1fa58255f8052cc32aeede1b7482d4361`
- File: `qwen2.5-coder-1.5b-instruct-q4_k_m.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 1.12 GB
- SHA256: `cc324af070c2ecbfd324a30884d2f951a7ff756aba85cb811a6ec436933bb046`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 3 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 3 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 4 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: apache-2.0
- Base model: Qwen/Qwen2.5-Coder-1.5B-Instruct
- Licence link: https://huggingface.co/Qwen/Qwen2.5-Coder-1.5B-Instruct/blob/2e1fd397ee46e1388853d2af2c993145b0f1098a/LICENSE
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/Qwen/Qwen2.5-Coder-1.5B-Instruct-GGUF/blob/f86cb2c1fa58255f8052cc32aeede1b7482d4361/qwen2.5-coder-1.5b-instruct-q4_k_m.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 26 metadata entries, no embedded chat template (evidence: GGUF v3 · 26 metadata entries · template=none)
- checksum: passed – SHA256 of qwen2.5-coder-1.5b-instruct-q4_k_m.gguf from the LFS metadata (evidence: cc324af070c2ecbfd324a30884d2f951a7ff756aba85cb811a6ec436933bb046)
- license: passed – apache-2.0 – licence of the base model Qwen/Qwen2.5-Coder-1.5B-Instruct (evidence: https://huggingface.co/Qwen/Qwen2.5-Coder-1.5B-Instruct/blob/2e1fd397ee46e1388853d2af2c993145b0f1098a/LICENSE)
- revision_pinned: passed – Revision f86cb2c1fa58 pinned (evidence: https://huggingface.co/Qwen/Qwen2.5-Coder-1.5B-Instruct-GGUF/commit/f86cb2c1fa58255f8052cc32aeede1b7482d4361)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
