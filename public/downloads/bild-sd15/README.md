# SD 1.5 – Dreamrun bundle

The classic open image model: 512 pixels and the widest tooling support.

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

- Repository: `stable-diffusion-v1-5/stable-diffusion-v1-5`
- Revision: `451f4fe16113bff5a5d2269ed5ad43b0592e9a14`
- File: `v1-5-pruned-emaonly.safetensors`
- Format: safetensors
- Size: 4.27 GB
- SHA256: `6ce0161689b3853acaa03779ec93eafe75a02f4ced659bee03f50797806fa2fa`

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

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/stable-diffusion-v1-5/stable-diffusion-v1-5/blob/451f4fe16113bff5a5d2269ed5ad43b0592e9a14/v1-5-pruned-emaonly.safetensors)
- hf_security_scan: failed – Hugging Face scan reports issues in v1-5-pruned.ckpt, v1-5-pruned-emaonly.ckpt (evidence: https://huggingface.co/stable-diffusion-v1-5/stable-diffusion-v1-5/blob/451f4fe16113bff5a5d2269ed5ad43b0592e9a14/v1-5-pruned.ckpt)
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-03)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of v1-5-pruned-emaonly.safetensors from the LFS metadata (evidence: 6ce0161689b3853acaa03779ec93eafe75a02f4ced659bee03f50797806fa2fa)
- license: passed – creativeml-openrail-m – licence of the uploaded model (evidence: https://huggingface.co/spaces/CompVis/stable-diffusion-license)
- revision_pinned: passed – Revision 451f4fe16113 pinned (evidence: https://huggingface.co/stable-diffusion-v1-5/stable-diffusion-v1-5/commit/451f4fe16113bff5a5d2269ed5ad43b0592e9a14)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
