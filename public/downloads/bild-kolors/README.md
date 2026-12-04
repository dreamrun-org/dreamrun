# Kolors – Dreamrun bundle

An SDXL-like model with a bilingual text encoder for 1024 pixels.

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
# engine: diffusers
```

## Model

- Repository: `Kwai-Kolors/Kolors`
- Revision: `59e638b67119d3b8e74c3f4905c6572deb4dbfbc`
- File: `unet/diffusion_pytorch_model.fp16.safetensors`
- Format: safetensors
- Quantisation: fp16
- Size: 5.16 GB
- SHA256: `425ff1dcbe3a70ac13d3afdd69bd4e3176b0c3260722527c80b210f11d2d966c`

## Requirements

- Accelerators: nvidia-cuda, cpu
- RAM: at least 8 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 8 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 8 GB for download and cache

## Licences

- Code licence: Apache-2.0
- Model licence: apache-2.0
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/Kwai-Kolors/Kolors/blob/59e638b67119d3b8e74c3f4905c6572deb4dbfbc/unet/diffusion_pytorch_model.fp16.safetensors)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-03)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of unet/diffusion_pytorch_model.fp16.safetensors from the LFS metadata (evidence: 425ff1dcbe3a70ac13d3afdd69bd4e3176b0c3260722527c80b210f11d2d966c)
- license: passed – apache-2.0 – licence of the uploaded model (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision 59e638b67119 pinned (evidence: https://huggingface.co/Kwai-Kolors/Kolors/commit/59e638b67119d3b8e74c3f4905c6572deb4dbfbc)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
