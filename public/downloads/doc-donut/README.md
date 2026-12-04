# Donut (Formulare) – Dreamrun bundle

Reads forms and receipts as images and returns structured fields.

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

- Repository: `naver-clova-ix/donut-base`
- Revision: `a959cf33c20e09215873e338299c900f57047c61`
- File: `pytorch_model.bin`
- Format: pytorch
- Quantisation: F32
- Size: 0.81 GB
- SHA256: `749f6e487d0cdbd7362d8b6a909174b93506d8631da0d15a6108bb6512ad5f48`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 3 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 2 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 3 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: mit
- Licence link: https://opensource.org/license/mit
- Commercial use: yes

## Verification

- format: failed – Pickle container (Torch ZIP) in a .bin file – loading it can execute code (evidence: https://huggingface.co/naver-clova-ix/donut-base/blob/a959cf33c20e09215873e338299c900f57047c61/pytorch_model.bin)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own picklescan: no dangerous globals in data.pkl inside the archive (evidence: picklescan 1.0.5 · infected=0 · dangerous=0 · 2026-12-04)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of pytorch_model.bin from the LFS metadata (evidence: 749f6e487d0cdbd7362d8b6a909174b93506d8631da0d15a6108bb6512ad5f48)
- license: passed – mit – licence of the uploaded model (evidence: https://opensource.org/license/mit)
- revision_pinned: passed – Revision a959cf33c20e pinned (evidence: https://huggingface.co/naver-clova-ix/donut-base/commit/a959cf33c20e09215873e338299c900f57047c61)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
