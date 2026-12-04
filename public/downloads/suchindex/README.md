# Suchindex – Dreamrun bundle

Embeddings for your own document search – the base layer for local RAG.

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

- Repository: `nomic-ai/nomic-embed-text-v1.5`
- Revision: `e9b6763023c676ca8431644204f50c2b100d9aab`
- File: `model.safetensors`
- Format: safetensors
- Quantisation: F32
- Size: 0.55 GB
- SHA256: `9e7d262b1fe5ea350782829496efa831901b77486bbde1cea54a4c822d010d5c`

## Requirements

- Accelerators: cpu
- RAM: at least 2 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 2 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 3 GB for download and cache

## Licences

- Code licence: Apache-2.0
- Model licence: apache-2.0
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/nomic-ai/nomic-embed-text-v1.5/blob/e9b6763023c676ca8431644204f50c2b100d9aab/model.safetensors)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/nomic-ai/nomic-embed-text-v1.5/blob/e9b6763023c676ca8431644204f50c2b100d9aab/model.safetensors)
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-03)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of model.safetensors from the LFS metadata (evidence: 9e7d262b1fe5ea350782829496efa831901b77486bbde1cea54a4c822d010d5c)
- license: passed – apache-2.0 – licence of the uploaded model (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision e9b6763023c6 pinned (evidence: https://huggingface.co/nomic-ai/nomic-embed-text-v1.5/commit/e9b6763023c676ca8431644204f50c2b100d9aab)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
