# Realistic Vision 5.1 – Dreamrun bundle

An SD 1.5 model for photo-like portraits and scenes.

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

- Repository: `SG161222/Realistic_Vision_V5.1_noVAE`
- Revision: `1e9f017a7b1eaefb63a1900ea6c5953d2739fd21`
- File: `Realistic_Vision_V5.1.safetensors`
- Format: safetensors
- Size: 4.27 GB
- SHA256: `00445494c80979e173c267644ea2d7c67a37fe3c50c9f4d5a161d8ecdd96cb2f`

## Requirements

- Accelerators: nvidia-cuda, cpu
- RAM: at least 7 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 7 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: Apache-2.0
- Model licence: creativeml-openrail-m
- Licence link: https://huggingface.co/spaces/CompVis/stable-diffusion-license
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/SG161222/Realistic_Vision_V5.1_noVAE/blob/1e9f017a7b1eaefb63a1900ea6c5953d2739fd21/Realistic_Vision_V5.1.safetensors)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-04)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of Realistic_Vision_V5.1.safetensors from the LFS metadata (evidence: 00445494c80979e173c267644ea2d7c67a37fe3c50c9f4d5a161d8ecdd96cb2f)
- license: passed – creativeml-openrail-m – licence of the uploaded model (evidence: https://huggingface.co/spaces/CompVis/stable-diffusion-license)
- revision_pinned: passed – Revision 1e9f017a7b1e pinned (evidence: https://huggingface.co/SG161222/Realistic_Vision_V5.1_noVAE/commit/1e9f017a7b1eaefb63a1900ea6c5953d2739fd21)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
