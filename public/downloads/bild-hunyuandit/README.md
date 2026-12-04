# HunyuanDiT – Dreamrun bundle

A bilingual diffusion transformer from Tencent for 1024 pixels.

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

- Repository: `Tencent-Hunyuan/HunyuanDiT`
- Revision: `b47a590cac7a3e1a973036700e45b3fe457e2239`
- File: `dialoggen/model-00001-of-00004.safetensors`
- Format: safetensors
- Size: 4.95 GB
- SHA256: `637b0ec71c788f9f66299c2584c8b0fcf4526bbc039ad38ceb38e5490f9af1ed`

## Requirements

- Accelerators: nvidia-cuda, cpu
- RAM: at least 8 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 8 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: Apache-2.0
- Model licence: tencent-hunyuan-community
- Licence link: https://huggingface.co/Tencent-Hunyuan/HunyuanDiT/blob/b47a590cac7a3e1a973036700e45b3fe457e2239/LICENSE.txt
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/Tencent-Hunyuan/HunyuanDiT/blob/b47a590cac7a3e1a973036700e45b3fe457e2239/dialoggen/model-00001-of-00004.safetensors)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/Tencent-Hunyuan/HunyuanDiT/blob/b47a590cac7a3e1a973036700e45b3fe457e2239/dialoggen/model-00001-of-00004.safetensors)
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-03)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of dialoggen/model-00001-of-00004.safetensors from the LFS metadata (evidence: 637b0ec71c788f9f66299c2584c8b0fcf4526bbc039ad38ceb38e5490f9af1ed)
- license: passed – tencent-hunyuan-community – licence of the uploaded model (evidence: https://huggingface.co/Tencent-Hunyuan/HunyuanDiT/blob/b47a590cac7a3e1a973036700e45b3fe457e2239/LICENSE.txt)
- revision_pinned: passed – Revision b47a590cac7a pinned (evidence: https://huggingface.co/Tencent-Hunyuan/HunyuanDiT/commit/b47a590cac7a3e1a973036700e45b3fe457e2239)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
