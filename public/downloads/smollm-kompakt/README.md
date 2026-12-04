# SmolLM2 Kompakt – Dreamrun bundle

A small chat model that stays responsive on weak laptops.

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
llama-server -m "$HOME/.dream/models/smollm2-1.7b-instruct-q4_k_m.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `HuggingFaceTB/SmolLM2-1.7B-Instruct-GGUF`
- Revision: `2d4a76a30b4af41ecd395c35725ac11688d4cfe4`
- File: `smollm2-1.7b-instruct-q4_k_m.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 1.06 GB
- SHA256: `decd2598bc2c8ed08c19adc3c8fdd461ee19ed5708679d1c54ef54a5a30d4f33`

## Requirements

- Accelerators: cpu, apple-metal, nvidia-cuda
- RAM: at least 3 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 2 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 4 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: apache-2.0
- Base model: HuggingFaceTB/SmolLM2-1.7B-Instruct
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B-Instruct-GGUF/blob/2d4a76a30b4af41ecd395c35725ac11688d4cfe4/smollm2-1.7b-instruct-q4_k_m.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 34 metadata entries, chat template checked (368 characters) (evidence: GGUF v3 · template=368 chars · suspicious=none)
- checksum: passed – SHA256 of smollm2-1.7b-instruct-q4_k_m.gguf from the LFS metadata (evidence: decd2598bc2c8ed08c19adc3c8fdd461ee19ed5708679d1c54ef54a5a30d4f33)
- license: passed – apache-2.0 – licence of the base model HuggingFaceTB/SmolLM2-1.7B-Instruct (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision 2d4a76a30b4a pinned (evidence: https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B-Instruct-GGUF/commit/2d4a76a30b4af41ecd395c35725ac11688d4cfe4)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
