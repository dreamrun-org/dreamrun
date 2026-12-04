# SmolLM2 360M – Dreamrun bundle

The smallest model in the catalogue: 360 million parameters, under 300 MB.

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
llama-server -m "$HOME/.dream/models/SmolLM2-360M-Instruct-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/SmolLM2-360M-Instruct-GGUF`
- Revision: `7be6f65f1db715fe5dc5a4634c0d459b4eed42ec`
- File: `SmolLM2-360M-Instruct-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 0.25 GB
- SHA256: `2fa3f013dcdd7b99f9b237717fa0b12d75bbb89984cc1274be1471a465bac9c2`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 2 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 1 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 3 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: apache-2.0
- Base model: HuggingFaceTB/SmolLM2-360M-Instruct
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/SmolLM2-360M-Instruct-GGUF/blob/7be6f65f1db715fe5dc5a4634c0d459b4eed42ec/SmolLM2-360M-Instruct-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 37 metadata entries, chat template checked (368 characters) (evidence: GGUF v3 · template=368 chars · suspicious=none)
- checksum: passed – SHA256 of SmolLM2-360M-Instruct-Q4_K_M.gguf from the LFS metadata (evidence: 2fa3f013dcdd7b99f9b237717fa0b12d75bbb89984cc1274be1471a465bac9c2)
- license: passed – apache-2.0 – licence of the base model HuggingFaceTB/SmolLM2-360M-Instruct (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision 7be6f65f1db7 pinned (evidence: https://huggingface.co/bartowski/SmolLM2-360M-Instruct-GGUF/commit/7be6f65f1db715fe5dc5a4634c0d459b4eed42ec)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
