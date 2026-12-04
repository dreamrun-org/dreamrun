# Sprach-Notiz – Dreamrun bundle

Turn speech into text without uploading your recording.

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
# engine: manual
```

## Model

- Repository: `ggerganov/whisper.cpp`
- Revision: `5359861c739e955e79d9a303bcbc70fb988958b1`
- File: `ggml-base.bin`
- Format: –
- Size: 0.15 GB
- SHA256: `60ed5bc3dd14eea856493d334349b405782ddcaf0028d4b5df4088345fba2efe`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 2 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 1 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 3 GB for download and cache

## Licences

- Code licence: unknown
- Model licence: mit
- Licence link: https://opensource.org/license/mit
- Commercial use: yes

## Verification

- format: passed – Binary .bin file without a pickle or ZIP signature (evidence: https://huggingface.co/ggerganov/whisper.cpp/blob/5359861c739e955e79d9a303bcbc70fb988958b1/ggml-base.bin)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/ggerganov/whisper.cpp/blob/5359861c739e955e79d9a303bcbc70fb988958b1/ggml-base.bin)
- dreamrun_scan: passed – Own scan: binary file, no pickle payload (evidence: dreamrun-scan v1 · magic=andere · pickle=false · 2026-12-04)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of ggml-base.bin from the LFS metadata (evidence: 60ed5bc3dd14eea856493d334349b405782ddcaf0028d4b5df4088345fba2efe)
- license: passed – mit – licence of the uploaded model (evidence: https://opensource.org/license/mit)
- revision_pinned: passed – Revision 5359861c739e pinned (evidence: https://huggingface.co/ggerganov/whisper.cpp/commit/5359861c739e955e79d9a303bcbc70fb988958b1)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
