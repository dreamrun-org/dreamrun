# Würstchen – Dreamrun bundle

A three-stage model that moves much of the work into a small latent space.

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

- Repository: `warp-ai/wuerstchen`
- Revision: `c3da41406ddd4d9c48c49aa93981a82354351b83`
- File: `decoder/diffusion_pytorch_model.safetensors`
- Format: safetensors
- Size: 4.23 GB
- SHA256: `1510c2cc1a891df02d61d79866c40c506e9099519829e0282c2a79d7e9c7e66f`

## Requirements

- Accelerators: nvidia-cuda, cpu
- RAM: at least 7 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 7 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: Apache-2.0
- Model licence: mit
- Licence link: https://opensource.org/license/mit
- Commercial use: yes

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/warp-ai/wuerstchen/blob/c3da41406ddd4d9c48c49aa93981a82354351b83/decoder/diffusion_pytorch_model.safetensors)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-03)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of decoder/diffusion_pytorch_model.safetensors from the LFS metadata (evidence: 1510c2cc1a891df02d61d79866c40c506e9099519829e0282c2a79d7e9c7e66f)
- license: passed – mit – licence of the uploaded model (evidence: https://opensource.org/license/mit)
- revision_pinned: passed – Revision c3da41406ddd pinned (evidence: https://huggingface.co/warp-ai/wuerstchen/commit/c3da41406ddd4d9c48c49aa93981a82354351b83)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
