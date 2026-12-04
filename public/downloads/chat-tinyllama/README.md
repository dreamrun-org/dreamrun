# TinyLlama 1,1B – Dreamrun bundle

TinyLlama, a 1.1B chat model with very low memory needs.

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
llama-server -m "$HOME/.dream/models/tinyllama-1.1b-chat-v1.0.Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF`
- Revision: `52e7645ba7c309695bec7ac98f4f005b139cf465`
- File: `tinyllama-1.1b-chat-v1.0.Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 0.62 GB
- SHA256: `9fecc3b3cd76bba89d504f29b616eedf7da85b96540e490ca5824d3f7d2776a0`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 2 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 2 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 3 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: apache-2.0
- Base model: TinyLlama/TinyLlama-1.1B-Chat-v1.0
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF/blob/52e7645ba7c309695bec7ac98f4f005b139cf465/tinyllama-1.1b-chat-v1.0.Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 23 metadata entries, chat template checked (410 characters) (evidence: GGUF v3 · template=410 chars · suspicious=none)
- checksum: passed – SHA256 of tinyllama-1.1b-chat-v1.0.Q4_K_M.gguf from the LFS metadata (evidence: 9fecc3b3cd76bba89d504f29b616eedf7da85b96540e490ca5824d3f7d2776a0)
- license: passed – apache-2.0 – licence of the base model TinyLlama/TinyLlama-1.1B-Chat-v1.0 (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision 52e7645ba7c3 pinned (evidence: https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF/commit/52e7645ba7c309695bec7ac98f4f005b139cf465)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
