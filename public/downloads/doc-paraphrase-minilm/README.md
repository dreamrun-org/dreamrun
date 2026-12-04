# Paraphrase Multilingual – Dreamrun bundle

Multilingual embedding model for similar sentences and paraphrases.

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

- Repository: `sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2`
- Revision: `e8f8c211226b894fcb81acc59f3b34ba3efd5f42`
- File: `model.safetensors`
- Format: safetensors
- Quantisation: F32
- Size: 0.47 GB
- SHA256: `eaa086f0ffee582aeb45b36e34cdd1fe2d6de2bef61f8a559a1bbc9bd955917b`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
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

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2/blob/e8f8c211226b894fcb81acc59f3b34ba3efd5f42/model.safetensors)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-04)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of model.safetensors from the LFS metadata (evidence: eaa086f0ffee582aeb45b36e34cdd1fe2d6de2bef61f8a559a1bbc9bd955917b)
- license: passed – apache-2.0 – licence of the uploaded model (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision e8f8c211226b pinned (evidence: https://huggingface.co/sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2/commit/e8f8c211226b894fcb81acc59f3b34ba3efd5f42)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
