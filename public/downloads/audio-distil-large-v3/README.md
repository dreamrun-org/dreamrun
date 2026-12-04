# Distil-Whisper Large v3 – Dreamrun bundle

Distilled Whisper: close to Large v3 but smaller and faster.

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
# engine: python
```

## Model

- Repository: `distil-whisper/distil-large-v3`
- Revision: `8d451f7dd78e428d06b6b2f4ee2b2b43f24932f5`
- File: `model.safetensors`
- Format: safetensors
- Size: 1.51 GB
- SHA256: `065e3775409aa2fb0e6893a91f7210d3f4c930536ab79acaa56dafbf7be3a475`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 4 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 3 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 4 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: mit
- Licence link: https://opensource.org/license/mit
- Commercial use: yes

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/distil-whisper/distil-large-v3/blob/8d451f7dd78e428d06b6b2f4ee2b2b43f24932f5/model.safetensors)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/distil-whisper/distil-large-v3/blob/8d451f7dd78e428d06b6b2f4ee2b2b43f24932f5/model.safetensors)
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-04)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of model.safetensors from the LFS metadata (evidence: 065e3775409aa2fb0e6893a91f7210d3f4c930536ab79acaa56dafbf7be3a475)
- license: passed – mit – licence of the uploaded model (evidence: https://opensource.org/license/mit)
- revision_pinned: passed – Revision 8d451f7dd78e pinned (evidence: https://huggingface.co/distil-whisper/distil-large-v3/commit/8d451f7dd78e428d06b6b2f4ee2b2b43f24932f5)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
