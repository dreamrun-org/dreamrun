# MiniCPM3 4B – Dreamrun bundle

Compact model with function calling for small devices.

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
llama-server -m "$HOME/.dream/models/minicpm3-4b-q4_k_m.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `openbmb/MiniCPM3-4B-GGUF`
- Revision: `816dc79b35f92827e0d2d87aacea3567e49661a8`
- File: `minicpm3-4b-q4_k_m.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 2.3 GB
- SHA256: `64913247e927414ecf47fd3e9ea8e3f0c9acae293f583dfa7e24b8872e20fa4c`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 5 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 4 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 5 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: apache-2.0
- Base model: openbmb/MiniCPM3-4B
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/openbmb/MiniCPM3-4B-GGUF/blob/816dc79b35f92827e0d2d87aacea3567e49661a8/minicpm3-4b-q4_k_m.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 31 metadata entries, chat template checked (196 characters) (evidence: GGUF v3 · template=196 chars · suspicious=none)
- checksum: passed – SHA256 of minicpm3-4b-q4_k_m.gguf from the LFS metadata (evidence: 64913247e927414ecf47fd3e9ea8e3f0c9acae293f583dfa7e24b8872e20fa4c)
- license: passed – apache-2.0 – licence of the base model openbmb/MiniCPM3-4B (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision 816dc79b35f9 pinned (evidence: https://huggingface.co/openbmb/MiniCPM3-4B-GGUF/commit/816dc79b35f92827e0d2d87aacea3567e49661a8)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
