# Ghibli Diffusion – Dreamrun bundle

An SD 1.5 fine-tune for a hand-drawn animation look with soft colours.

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

- Repository: `nitrosocke/Ghibli-Diffusion`
- Revision: `7600fd7538c9030fb60fa7bca17bf048c86466b3`
- File: `unet/diffusion_pytorch_model.safetensors`
- Format: safetensors
- Size: 3.44 GB
- SHA256: `0e6d20caba1b8bc114634617c5bb2b730ea67138cc980478d3c0068782357b6e`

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

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/nitrosocke/Ghibli-Diffusion/blob/7600fd7538c9030fb60fa7bca17bf048c86466b3/unet/diffusion_pytorch_model.safetensors)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-04)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of unet/diffusion_pytorch_model.safetensors from the LFS metadata (evidence: 0e6d20caba1b8bc114634617c5bb2b730ea67138cc980478d3c0068782357b6e)
- license: passed – creativeml-openrail-m – licence of the uploaded model (evidence: https://huggingface.co/spaces/CompVis/stable-diffusion-license)
- revision_pinned: passed – Revision 7600fd7538c9 pinned (evidence: https://huggingface.co/nitrosocke/Ghibli-Diffusion/commit/7600fd7538c9030fb60fa7bca17bf048c86466b3)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
