# SDXL Refiner – Dreamrun bundle

The second SDXL stage: refines a base image at 1024 pixels.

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

- Repository: `stabilityai/stable-diffusion-xl-refiner-1.0`
- Revision: `5d4cfe854c9a9a87939ff3653551c2b3c99a4356`
- File: `sd_xl_refiner_1.0.safetensors`
- Format: safetensors
- Size: 6.08 GB
- SHA256: `7440042bbdc8a24813002c09b6b69b64dc90fded4472613437b7f55f9b7d9c5f`

## Requirements

- Accelerators: nvidia-cuda, cpu
- RAM: at least 10 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 9 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 9 GB for download and cache

## Licences

- Code licence: Apache-2.0
- Model licence: openrail++
- Licence link: https://huggingface.co/stabilityai/stable-diffusion-xl-refiner-1.0/blob/5d4cfe854c9a9a87939ff3653551c2b3c99a4356/LICENSE.md
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/stabilityai/stable-diffusion-xl-refiner-1.0/blob/5d4cfe854c9a9a87939ff3653551c2b3c99a4356/sd_xl_refiner_1.0.safetensors)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-04)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of sd_xl_refiner_1.0.safetensors from the LFS metadata (evidence: 7440042bbdc8a24813002c09b6b69b64dc90fded4472613437b7f55f9b7d9c5f)
- license: passed – openrail++ – licence of the uploaded model (evidence: https://huggingface.co/stabilityai/stable-diffusion-xl-refiner-1.0/blob/5d4cfe854c9a9a87939ff3653551c2b3c99a4356/LICENSE.md)
- revision_pinned: passed – Revision 5d4cfe854c9a pinned (evidence: https://huggingface.co/stabilityai/stable-diffusion-xl-refiner-1.0/commit/5d4cfe854c9a9a87939ff3653551c2b3c99a4356)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
