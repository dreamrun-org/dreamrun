# SmolLM2 1,7B – Dreamrun bundle

A 1.7B model from Hugging Face trained on everyday text.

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
llama-server -m "$HOME/.dream/models/SmolLM2-1.7B-Instruct-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/SmolLM2-1.7B-Instruct-GGUF`
- Revision: `1f03464768bfcc0319fc50da8ff5fb20b6417ba2`
- File: `SmolLM2-1.7B-Instruct-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 0.98 GB
- SHA256: `77665ea4815999596525c636fbeb56ba8b080b46ae85efef4f0d986a139834d7`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 3 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 2 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 3 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: apache-2.0
- Base model: HuggingFaceTB/SmolLM2-1.7B-Instruct
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/SmolLM2-1.7B-Instruct-GGUF/blob/1f03464768bfcc0319fc50da8ff5fb20b6417ba2/SmolLM2-1.7B-Instruct-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 38 metadata entries, chat template checked (368 characters) (evidence: GGUF v3 · template=368 chars · suspicious=none)
- checksum: passed – SHA256 of SmolLM2-1.7B-Instruct-Q4_K_M.gguf from the LFS metadata (evidence: 77665ea4815999596525c636fbeb56ba8b080b46ae85efef4f0d986a139834d7)
- license: passed – apache-2.0 – licence of the base model HuggingFaceTB/SmolLM2-1.7B-Instruct (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision 1f03464768bf pinned (evidence: https://huggingface.co/bartowski/SmolLM2-1.7B-Instruct-GGUF/commit/1f03464768bfcc0319fc50da8ff5fb20b6417ba2)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
