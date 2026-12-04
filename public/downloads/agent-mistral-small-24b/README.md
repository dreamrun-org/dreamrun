# Mistral Small 24B – Dreamrun bundle

A 24B instruct model for more demanding planning.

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
llama-server -m "$HOME/.dream/models/Mistral-Small-24B-Instruct-2501-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/Mistral-Small-24B-Instruct-2501-GGUF`
- Revision: `62a613c92d5a5f73bba6d348b51433b232c4640c`
- File: `Mistral-Small-24B-Instruct-2501-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 13.35 GB
- SHA256: `d1a6d049f09730c3f8ba26cf6b0b60c89790b5fdafa9a59c819acdfe93fffd1b`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 20 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 32 GB RAM
- VRAM: at least 19 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 16 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: apache-2.0
- Base model: mistralai/Mistral-Small-24B-Instruct-2501
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/Mistral-Small-24B-Instruct-2501-GGUF/blob/62a613c92d5a5f73bba6d348b51433b232c4640c/Mistral-Small-24B-Instruct-2501-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 44 metadata entries, no embedded chat template (evidence: GGUF v3 · 44 metadata entries · template=none)
- checksum: passed – SHA256 of Mistral-Small-24B-Instruct-2501-Q4_K_M.gguf from the LFS metadata (evidence: d1a6d049f09730c3f8ba26cf6b0b60c89790b5fdafa9a59c819acdfe93fffd1b)
- license: passed – apache-2.0 – licence of the base model mistralai/Mistral-Small-24B-Instruct-2501 (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision 62a613c92d5a pinned (evidence: https://huggingface.co/bartowski/Mistral-Small-24B-Instruct-2501-GGUF/commit/62a613c92d5a5f73bba6d348b51433b232c4640c)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
