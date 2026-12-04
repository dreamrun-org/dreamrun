# EXAONE 3.5 7.8B – Dreamrun bundle

LG model focused on multilingual instructions.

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
llama-server -m "$HOME/.dream/models/EXAONE-3.5-7.8B-Instruct-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/EXAONE-3.5-7.8B-Instruct-GGUF`
- Revision: `d8feb5af8cc3edc7efddf187e8a9f8dcff2e0cfe`
- File: `EXAONE-3.5-7.8B-Instruct-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 4.44 GB
- SHA256: `3224531828df45db7834521a7310cd4bbd9c998168ba64fbee81d9be0c2cdee0`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 7 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 7 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: exaone
- Base model: LGAI-EXAONE/EXAONE-3.5-7.8B-Instruct
- Licence link: https://huggingface.co/LGAI-EXAONE/EXAONE-3.5-7.8B-Instruct/blob/553ea250b9a5317231459279d5847d6cf955b9aa/LICENSE
- Commercial use: no

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/EXAONE-3.5-7.8B-Instruct-GGUF/blob/d8feb5af8cc3edc7efddf187e8a9f8dcff2e0cfe/EXAONE-3.5-7.8B-Instruct-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 36 metadata entries, chat template checked (339 characters) (evidence: GGUF v3 · template=339 chars · suspicious=none)
- checksum: passed – SHA256 of EXAONE-3.5-7.8B-Instruct-Q4_K_M.gguf from the LFS metadata (evidence: 3224531828df45db7834521a7310cd4bbd9c998168ba64fbee81d9be0c2cdee0)
- license: passed – exaone – licence of the base model LGAI-EXAONE/EXAONE-3.5-7.8B-Instruct (evidence: https://huggingface.co/LGAI-EXAONE/EXAONE-3.5-7.8B-Instruct/blob/553ea250b9a5317231459279d5847d6cf955b9aa/LICENSE)
- revision_pinned: passed – Revision d8feb5af8cc3 pinned (evidence: https://huggingface.co/bartowski/EXAONE-3.5-7.8B-Instruct-GGUF/commit/d8feb5af8cc3edc7efddf187e8a9f8dcff2e0cfe)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
