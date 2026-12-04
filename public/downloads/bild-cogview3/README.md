# CogView3-Plus – Dreamrun bundle

A diffusion transformer from the CogView series for 1024 pixels.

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

- Repository: `THUDM/CogView3-Plus-3B`
- Revision: `5d70e40732ac0efac98524c51a7fa9c82707f1e5`
- File: `transformer/diffusion_pytorch_model-00001-of-00002.safetensors`
- Format: safetensors
- Size: 5 GB
- SHA256: `f6227325d23f2e06c40b7f222322c1db36af8d0122d6f6cd99f395d63945ce7e`

## Requirements

- Accelerators: nvidia-cuda, cpu
- RAM: at least 8 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 8 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: Apache-2.0
- Model licence: apache-2.0
- Licence link: LICENSE.md
- Commercial use: yes

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/THUDM/CogView3-Plus-3B/blob/5d70e40732ac0efac98524c51a7fa9c82707f1e5/transformer/diffusion_pytorch_model-00001-of-00002.safetensors)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-04)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of transformer/diffusion_pytorch_model-00001-of-00002.safetensors from the LFS metadata (evidence: f6227325d23f2e06c40b7f222322c1db36af8d0122d6f6cd99f395d63945ce7e)
- license: passed – apache-2.0 – licence of the uploaded model (evidence: LICENSE.md)
- revision_pinned: passed – Revision 5d70e40732ac pinned (evidence: https://huggingface.co/THUDM/CogView3-Plus-3B/commit/5d70e40732ac0efac98524c51a7fa9c82707f1e5)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
