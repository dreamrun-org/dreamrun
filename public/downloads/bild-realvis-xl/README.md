# RealVisXL V4 – Dreamrun bundle

A photoreal SDXL model for 1024 pixels.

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

- Repository: `SG161222/RealVisXL_V4.0`
- Revision: `26dfe44930964cd70d0a817b6d1cc945c130e38d`
- File: `unet/diffusion_pytorch_model.fp16.safetensors`
- Format: safetensors
- Quantisation: fp16
- Size: 5.14 GB
- SHA256: `dc2027ec2344f8554ba3a691130f41707b23bb4822db44463b5434343c856003`

## Requirements

- Accelerators: nvidia-cuda, cpu
- RAM: at least 8 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 8 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 8 GB for download and cache

## Licences

- Code licence: Apache-2.0
- Model licence: openrail++
- Licence link: https://huggingface.co/spaces/CompVis/stable-diffusion-license
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/SG161222/RealVisXL_V4.0/blob/26dfe44930964cd70d0a817b6d1cc945c130e38d/unet/diffusion_pytorch_model.fp16.safetensors)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-04)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of unet/diffusion_pytorch_model.fp16.safetensors from the LFS metadata (evidence: dc2027ec2344f8554ba3a691130f41707b23bb4822db44463b5434343c856003)
- license: passed – openrail++ – licence of the uploaded model (evidence: https://huggingface.co/spaces/CompVis/stable-diffusion-license)
- revision_pinned: passed – Revision 26dfe4493096 pinned (evidence: https://huggingface.co/SG161222/RealVisXL_V4.0/commit/26dfe44930964cd70d0a817b6d1cc945c130e38d)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
