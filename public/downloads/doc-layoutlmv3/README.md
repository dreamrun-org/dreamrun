# LayoutLMv3 – Dreamrun bundle

Understands layout and text of document pages together.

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

- Repository: `microsoft/layoutlmv3-base`
- Revision: `cfbbbff0762e6aab37086fdd4739ad14fe7d5db4`
- File: `model.safetensors`
- Format: safetensors
- Quantisation: F32
- Size: 0.5 GB
- SHA256: `3c6bd09290e28867c32adf634a6b36574ff43a9e53539633f5ac540015ac2baf`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 2 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 2 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 3 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: cc-by-nc-sa-4.0
- Licence link: https://creativecommons.org/licenses/by-nc-sa/4.0/
- Commercial use: no

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/microsoft/layoutlmv3-base/blob/cfbbbff0762e6aab37086fdd4739ad14fe7d5db4/model.safetensors)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-03)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of model.safetensors from the LFS metadata (evidence: 3c6bd09290e28867c32adf634a6b36574ff43a9e53539633f5ac540015ac2baf)
- license: passed – cc-by-nc-sa-4.0 – licence of the uploaded model (evidence: https://creativecommons.org/licenses/by-nc-sa/4.0/)
- revision_pinned: passed – Revision cfbbbff0762e pinned (evidence: https://huggingface.co/microsoft/layoutlmv3-base/commit/cfbbbff0762e6aab37086fdd4739ad14fe7d5db4)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
