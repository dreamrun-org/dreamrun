# PixArt-Sigma – Dreamrun bundle

A diffusion transformer (DiT) for 1024 pixels and above.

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

- Repository: `PixArt-alpha/PixArt-Sigma-XL-2-1024-MS`
- Revision: `e102b3591cc82e97071b8b4cb90d834d0c487207`
- File: `transformer/diffusion_pytorch_model.safetensors`
- Format: safetensors
- Size: 2.45 GB
- SHA256: `2fa4dee9229c02b03163f57bdb8e80c7a5ee364b7161796abe9c05e8dd13f239`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 5 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 4 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 5 GB for download and cache

## Licences

- Code licence: Apache-2.0
- Model licence: openrail++
- Licence link: https://huggingface.co/spaces/CompVis/stable-diffusion-license
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/PixArt-alpha/PixArt-Sigma-XL-2-1024-MS/blob/e102b3591cc82e97071b8b4cb90d834d0c487207/transformer/diffusion_pytorch_model.safetensors)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-03)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of transformer/diffusion_pytorch_model.safetensors from the LFS metadata (evidence: 2fa4dee9229c02b03163f57bdb8e80c7a5ee364b7161796abe9c05e8dd13f239)
- license: passed – openrail++ – licence of the uploaded model (evidence: https://huggingface.co/spaces/CompVis/stable-diffusion-license)
- revision_pinned: passed – Revision e102b3591cc8 pinned (evidence: https://huggingface.co/PixArt-alpha/PixArt-Sigma-XL-2-1024-MS/commit/e102b3591cc82e97071b8b4cb90d834d0c487207)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
