# OpenJourney v4 – Dreamrun bundle

The fourth OpenJourney release in diffusers format with separate components.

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

- Repository: `prompthero/openjourney-v4`
- Revision: `b195ed2d503f3eb29637050a886d77bd81d35f0e`
- File: `unet/diffusion_pytorch_model.safetensors`
- Format: safetensors
- Size: 3.44 GB
- SHA256: `5e9d371c67da8911865895914f993775a06e3b5f3a2e721e8977abdf33d8cee7`

## Requirements

- Accelerators: nvidia-cuda, cpu
- RAM: at least 6 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 6 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 6 GB for download and cache

## Licences

- Code licence: Apache-2.0
- Model licence: creativeml-openrail-m
- Licence link: https://huggingface.co/spaces/CompVis/stable-diffusion-license
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/prompthero/openjourney-v4/blob/b195ed2d503f3eb29637050a886d77bd81d35f0e/unet/diffusion_pytorch_model.safetensors)
- hf_security_scan: failed – Hugging Face scan reports issues in openjourney-v4.ckpt, text_encoder/model.safetensors (evidence: https://huggingface.co/prompthero/openjourney-v4/blob/b195ed2d503f3eb29637050a886d77bd81d35f0e/openjourney-v4.ckpt)
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-03)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of unet/diffusion_pytorch_model.safetensors from the LFS metadata (evidence: 5e9d371c67da8911865895914f993775a06e3b5f3a2e721e8977abdf33d8cee7)
- license: passed – creativeml-openrail-m – licence of the uploaded model (evidence: https://huggingface.co/spaces/CompVis/stable-diffusion-license)
- revision_pinned: passed – Revision b195ed2d503f pinned (evidence: https://huggingface.co/prompthero/openjourney-v4/commit/b195ed2d503f3eb29637050a886d77bd81d35f0e)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
