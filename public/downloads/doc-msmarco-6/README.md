# MS MARCO Cross-Encoder 6 – Dreamrun bundle

Small cross-encoder that scores query and passage together.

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

- Repository: `cross-encoder/ms-marco-MiniLM-L-6-v2`
- Revision: `233902d25c440f23af6f7d6e94d2946bac0bee0a`
- File: `model.safetensors`
- Format: safetensors
- Quantisation: F32
- Size: 0.09 GB
- SHA256: `821d1aa69520101d6e0737f78a042ae25b19e5cb9160701909d10434f4aeb0ae`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 2 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 1 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 3 GB for download and cache

## Licences

- Code licence: Apache-2.0
- Model licence: apache-2.0
- Base model: cross-encoder/ms-marco-MiniLM-L12-v2
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/cross-encoder/ms-marco-MiniLM-L-6-v2/blob/233902d25c440f23af6f7d6e94d2946bac0bee0a/model.safetensors)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/cross-encoder/ms-marco-MiniLM-L-6-v2/blob/233902d25c440f23af6f7d6e94d2946bac0bee0a/model.safetensors)
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-04)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of model.safetensors from the LFS metadata (evidence: 821d1aa69520101d6e0737f78a042ae25b19e5cb9160701909d10434f4aeb0ae)
- license: passed – apache-2.0 – licence of the base model cross-encoder/ms-marco-MiniLM-L12-v2 (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision 233902d25c44 pinned (evidence: https://huggingface.co/cross-encoder/ms-marco-MiniLM-L-6-v2/commit/233902d25c440f23af6f7d6e94d2946bac0bee0a)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
