# BGE Base (EN) – Dreamrun bundle

Mid-sized BGE model for English search.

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

- Repository: `BAAI/bge-base-en-v1.5`
- Revision: `a5beb1e3e68b9ab74eb54cfd186867f64f240e1a`
- File: `model.safetensors`
- Format: safetensors
- Quantisation: F32
- Size: 0.44 GB
- SHA256: `c7c1988aae201f80cf91a5dbbd5866409503b89dcaba877ca6dba7dd0a5167d7`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 2 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 2 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 3 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: mit
- Licence link: https://opensource.org/license/mit
- Commercial use: yes

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/BAAI/bge-base-en-v1.5/blob/a5beb1e3e68b9ab74eb54cfd186867f64f240e1a/model.safetensors)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/BAAI/bge-base-en-v1.5/blob/a5beb1e3e68b9ab74eb54cfd186867f64f240e1a/model.safetensors)
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-04)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of model.safetensors from the LFS metadata (evidence: c7c1988aae201f80cf91a5dbbd5866409503b89dcaba877ca6dba7dd0a5167d7)
- license: passed – mit – licence of the uploaded model (evidence: https://opensource.org/license/mit)
- revision_pinned: passed – Revision a5beb1e3e68b pinned (evidence: https://huggingface.co/BAAI/bge-base-en-v1.5/commit/a5beb1e3e68b9ab74eb54cfd186867f64f240e1a)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
