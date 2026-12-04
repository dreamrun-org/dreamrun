# Mistral 7B – Dreamrun bundle

Mistral 7B Instruct v0.3, a compact model with an extended vocabulary.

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
llama-server -m "$HOME/.dream/models/Mistral-7B-Instruct-v0.3-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/Mistral-7B-Instruct-v0.3-GGUF`
- Revision: `61fd4167fff3ab01ee1cfe0da183fa27a944db48`
- File: `Mistral-7B-Instruct-v0.3-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 4.07 GB
- SHA256: `1270d22c0fbb3d092fb725d4d96c457b7b687a5f5a715abe1e818da303e562b6`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 7 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 6 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: apache-2.0
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/Mistral-7B-Instruct-v0.3-GGUF/blob/61fd4167fff3ab01ee1cfe0da183fa27a944db48/Mistral-7B-Instruct-v0.3-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 29 metadata entries, chat template checked (470 characters) (evidence: GGUF v3 · template=470 chars · suspicious=none)
- checksum: passed – SHA256 of Mistral-7B-Instruct-v0.3-Q4_K_M.gguf from the LFS metadata (evidence: 1270d22c0fbb3d092fb725d4d96c457b7b687a5f5a715abe1e818da303e562b6)
- license: passed – apache-2.0 – licence of the uploaded model (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision 61fd4167fff3 pinned (evidence: https://huggingface.co/bartowski/Mistral-7B-Instruct-v0.3-GGUF/commit/61fd4167fff3ab01ee1cfe0da183fa27a944db48)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
