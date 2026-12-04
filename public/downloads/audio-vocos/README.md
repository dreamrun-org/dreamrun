# Vocos – Dreamrun bundle

Fast vocoder: turn mel spectrograms back into audio.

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

- Repository: `charactr/vocos-mel-24khz`
- Revision: `0feb3fdd929bcd6649e0e7c5a688cf7dd012ef21`
- File: `pytorch_model.bin`
- Format: pytorch
- Size: 0.05 GB
- SHA256: `97ec976ad1fd67a33ab2682d29c0ac7df85234fae875aefcc5fb215681a91b2a`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 2 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 1 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 3 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: mit
- Licence link: https://opensource.org/license/mit
- Commercial use: yes

## Verification

- format: failed – Pickle container (Torch ZIP) in a .bin file – loading it can execute code (evidence: https://huggingface.co/charactr/vocos-mel-24khz/blob/0feb3fdd929bcd6649e0e7c5a688cf7dd012ef21/pytorch_model.bin)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/charactr/vocos-mel-24khz/blob/0feb3fdd929bcd6649e0e7c5a688cf7dd012ef21/pytorch_model.bin)
- dreamrun_scan: passed – Own picklescan: no dangerous globals in data.pkl inside the archive (evidence: picklescan 1.0.4 · infected=0 · dangerous=0 · 2026-12-03)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of pytorch_model.bin from the LFS metadata (evidence: 97ec976ad1fd67a33ab2682d29c0ac7df85234fae875aefcc5fb215681a91b2a)
- license: passed – mit – licence of the uploaded model (evidence: https://opensource.org/license/mit)
- revision_pinned: passed – Revision 0feb3fdd929b pinned (evidence: https://huggingface.co/charactr/vocos-mel-24khz/commit/0feb3fdd929bcd6649e0e7c5a688cf7dd012ef21)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
