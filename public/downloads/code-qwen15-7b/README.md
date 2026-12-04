# CodeQwen 1.5 7B – Dreamrun bundle

A 7B coder with long context for larger files.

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
llama-server -m "$HOME/.dream/models/CodeQwen1.5-7B-Chat-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/CodeQwen1.5-7B-Chat-GGUF`
- Revision: `1546e4cb85cb9c8b402193f01e3f8bac97398e1e`
- File: `CodeQwen1.5-7B-Chat-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 4.74 GB
- SHA256: `377d950f7f0b42662f84b19308e1939fd39b0bac82f486c73c89327cff07403b`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 8 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 7 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: tongyi-qianwen
- Licence link: https://huggingface.co/Qwen/CodeQwen1.5-7B-Chat/blob/1546e4cb85cb9c8b402193f01e3f8bac97398e1e/LICENSE
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/CodeQwen1.5-7B-Chat-GGUF/blob/1546e4cb85cb9c8b402193f01e3f8bac97398e1e/CodeQwen1.5-7B-Chat-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 23 metadata entries, chat template checked (327 characters) (evidence: GGUF v3 · template=327 chars · suspicious=none)
- checksum: passed – SHA256 of CodeQwen1.5-7B-Chat-Q4_K_M.gguf from the LFS metadata (evidence: 377d950f7f0b42662f84b19308e1939fd39b0bac82f486c73c89327cff07403b)
- license: passed – tongyi-qianwen – licence of the uploaded model (evidence: https://huggingface.co/Qwen/CodeQwen1.5-7B-Chat/blob/1546e4cb85cb9c8b402193f01e3f8bac97398e1e/LICENSE)
- revision_pinned: passed – Revision 1546e4cb85cb pinned (evidence: https://huggingface.co/bartowski/CodeQwen1.5-7B-Chat-GGUF/commit/1546e4cb85cb9c8b402193f01e3f8bac97398e1e)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
