# Coder 7B – Dreamrun bundle

A 7B coder for autocomplete and refactoring, with long context.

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
llama-server -m "$HOME/.dream/models/Qwen2.5-Coder-7B-Instruct-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/Qwen2.5-Coder-7B-Instruct-GGUF`
- Revision: `1f629da0c8bed16b9e50cee91c70693650e66c35`
- File: `Qwen2.5-Coder-7B-Instruct-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 4.68 GB
- SHA256: `1664fccab734674a50763490a8c6931b70e3f2f8ec10031b54806d30e5f956b6`

## Requirements

- Accelerators: nvidia-cuda, apple-metal, cpu
- RAM: at least 8 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 7 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: apache-2.0
- Base model: Qwen/Qwen2.5-Coder-7B-Instruct
- Licence link: https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct/blob/c03e6d358207e414f1eca0bb1891e29f1db0e242/LICENSE
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/Qwen2.5-Coder-7B-Instruct-GGUF/blob/1f629da0c8bed16b9e50cee91c70693650e66c35/Qwen2.5-Coder-7B-Instruct-Q4_K_M.gguf)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/bartowski/Qwen2.5-Coder-7B-Instruct-GGUF/blob/1f629da0c8bed16b9e50cee91c70693650e66c35/Qwen2.5-Coder-7B-Instruct-Q4_K_M.gguf)
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 38 metadata entries, no embedded chat template (evidence: GGUF v3 · 38 metadata entries · template=none)
- checksum: passed – SHA256 of Qwen2.5-Coder-7B-Instruct-Q4_K_M.gguf from the LFS metadata (evidence: 1664fccab734674a50763490a8c6931b70e3f2f8ec10031b54806d30e5f956b6)
- license: passed – apache-2.0 – licence of the base model Qwen/Qwen2.5-Coder-7B-Instruct (evidence: https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct/blob/c03e6d358207e414f1eca0bb1891e29f1db0e242/LICENSE)
- revision_pinned: passed – Revision 1f629da0c8be pinned (evidence: https://huggingface.co/bartowski/Qwen2.5-Coder-7B-Instruct-GGUF/commit/1f629da0c8bed16b9e50cee91c70693650e66c35)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
