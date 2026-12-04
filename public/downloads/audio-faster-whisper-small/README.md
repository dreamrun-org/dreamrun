# Faster-Whisper Small – Dreamrun bundle

Whisper Small in CTranslate2 format for fast transcription on CPU.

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

Install the runtime named in `dream.yaml` and follow its documentation.

```bash
# engine: faster-whisper
```

## Model

- Repository: `Systran/faster-whisper-small`
- Revision: `536b0662742c02347bc0e980a01041f333bce120`
- File: `model.bin`
- Format: ctranslate2
- Size: 0.48 GB
- SHA256: `3e305921506d8872816023e4c273e75d2419fb89b24da97b4fe7bce14170d671`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 2 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 2 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 3 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: mit
- Licence link: https://opensource.org/license/mit
- Commercial use: yes

## Verification

- format: passed – Binary .bin file without a pickle or ZIP signature (evidence: https://huggingface.co/Systran/faster-whisper-small/blob/536b0662742c02347bc0e980a01041f333bce120/model.bin)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: binary file, no pickle payload (evidence: dreamrun-scan v1 · magic=andere · pickle=false · 2026-12-03)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of model.bin from the LFS metadata (evidence: 3e305921506d8872816023e4c273e75d2419fb89b24da97b4fe7bce14170d671)
- license: passed – mit – licence of the uploaded model (evidence: https://opensource.org/license/mit)
- revision_pinned: passed – Revision 536b0662742c pinned (evidence: https://huggingface.co/Systran/faster-whisper-small/commit/536b0662742c02347bc0e980a01041f333bce120)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
