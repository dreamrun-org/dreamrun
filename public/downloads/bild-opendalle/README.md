# OpenDalle 1.1 – Dreamrun bundle

An SDXL fine-tune for 1024 pixels under a non-commercial licence.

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

- Repository: `dataautogpt3/OpenDalleV1.1`
- Revision: `0156da6857f31bece76ff5a847fe51bce0f81e0a`
- File: `unet/diffusion_pytorch_model.fp16.safetensors`
- Format: safetensors
- Quantisation: fp16
- Size: 5.14 GB
- SHA256: `c0899fa944953c75de6dd05416cbf04135bb4b0754fea704ed56befdfdd19ce6`

## Requirements

- Accelerators: nvidia-cuda, cpu
- RAM: at least 8 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 8 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 8 GB for download and cache

## Licences

- Code licence: Apache-2.0
- Model licence: cc-by-nc-nd-4.0
- Licence link: https://creativecommons.org/licenses/by-nc-nd/4.0/
- Commercial use: no

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/dataautogpt3/OpenDalleV1.1/blob/0156da6857f31bece76ff5a847fe51bce0f81e0a/unet/diffusion_pytorch_model.fp16.safetensors)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/dataautogpt3/OpenDalleV1.1/blob/0156da6857f31bece76ff5a847fe51bce0f81e0a/unet/diffusion_pytorch_model.fp16.safetensors)
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-03)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of unet/diffusion_pytorch_model.fp16.safetensors from the LFS metadata (evidence: c0899fa944953c75de6dd05416cbf04135bb4b0754fea704ed56befdfdd19ce6)
- license: passed – cc-by-nc-nd-4.0 – licence of the uploaded model (evidence: https://creativecommons.org/licenses/by-nc-nd/4.0/)
- revision_pinned: passed – Revision 0156da6857f3 pinned (evidence: https://huggingface.co/dataautogpt3/OpenDalleV1.1/commit/0156da6857f31bece76ff5a847fe51bce0f81e0a)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
