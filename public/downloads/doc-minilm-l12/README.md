# MiniLM L12 – Dreamrun bundle

Compact embedding model, slightly more accurate than the 6-layer variant.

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

- Repository: `sentence-transformers/all-MiniLM-L12-v2`
- Revision: `a50ef00143b4d5391434df20ae11632588ac25be`
- File: `model.safetensors`
- Format: safetensors
- Quantisation: F32
- Size: 0.13 GB
- SHA256: `d2d541e5f101695ae495eacd867a8d025ecfe8f9674fb23aa6cf93cdb60a5542`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 2 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 1 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 3 GB for download and cache

## Licences

- Code licence: Apache-2.0
- Model licence: mit
- Base model: microsoft/MiniLM-L12-H384-uncased
- Licence link: https://opensource.org/license/mit
- Commercial use: yes

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/sentence-transformers/all-MiniLM-L12-v2/blob/a50ef00143b4d5391434df20ae11632588ac25be/model.safetensors)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/sentence-transformers/all-MiniLM-L12-v2/blob/a50ef00143b4d5391434df20ae11632588ac25be/model.safetensors)
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-04)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of model.safetensors from the LFS metadata (evidence: d2d541e5f101695ae495eacd867a8d025ecfe8f9674fb23aa6cf93cdb60a5542)
- license: passed – mit – licence of the base model microsoft/MiniLM-L12-H384-uncased (evidence: https://opensource.org/license/mit)
- revision_pinned: passed – Revision a50ef00143b4 pinned (evidence: https://huggingface.co/sentence-transformers/all-MiniLM-L12-v2/commit/a50ef00143b4d5391434df20ae11632588ac25be)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
