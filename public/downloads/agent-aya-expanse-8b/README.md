# Aya Expanse 8B – Dreamrun bundle

Multilingual model for agents beyond English.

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
llama-server -m "$HOME/.dream/models/aya-expanse-8b-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/aya-expanse-8b-GGUF`
- Revision: `f9d62ed0c58e6f2ae17975df990b1b8a4013b596`
- File: `aya-expanse-8b-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 4.71 GB
- SHA256: `9592bad943fe56cf93200286a0a4b00a158cd84a408f227b9978ec5879002fb8`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 8 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 7 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: cc-by-nc-4.0
- Base model: CohereForAI/aya-expanse-8b
- Licence link: https://creativecommons.org/licenses/by-nc/4.0/
- Commercial use: no

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/aya-expanse-8b-GGUF/blob/f9d62ed0c58e6f2ae17975df990b1b8a4013b596/aya-expanse-8b-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 37 metadata entries, no embedded chat template (evidence: GGUF v3 · 37 metadata entries · template=none)
- checksum: passed – SHA256 of aya-expanse-8b-Q4_K_M.gguf from the LFS metadata (evidence: 9592bad943fe56cf93200286a0a4b00a158cd84a408f227b9978ec5879002fb8)
- license: passed – cc-by-nc-4.0 – licence of the base model CohereForAI/aya-expanse-8b (evidence: https://creativecommons.org/licenses/by-nc/4.0/)
- revision_pinned: passed – Revision f9d62ed0c58e pinned (evidence: https://huggingface.co/bartowski/aya-expanse-8b-GGUF/commit/f9d62ed0c58e6f2ae17975df990b1b8a4013b596)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
