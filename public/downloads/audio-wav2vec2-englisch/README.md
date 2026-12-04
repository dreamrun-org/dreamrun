# Wav2Vec2 Englisch – Dreamrun bundle

English wav2vec2 on LibriSpeech, good for clean speech.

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

- Repository: `facebook/wav2vec2-large-960h`
- Revision: `bdeaacdf88f7a155f50a2704bc967aa81fbbb2ab`
- File: `pytorch_model.bin`
- Format: pytorch
- Size: 1.26 GB
- SHA256: `7aef99395c7b7ab5b78b6d00bdf71aebd93a7340b72d614303d598de8f94a10f`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 3 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 3 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 4 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: apache-2.0
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: failed – Pickle container (Torch ZIP) in a .bin file – loading it can execute code (evidence: https://huggingface.co/facebook/wav2vec2-large-960h/blob/bdeaacdf88f7a155f50a2704bc967aa81fbbb2ab/pytorch_model.bin)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/facebook/wav2vec2-large-960h/blob/bdeaacdf88f7a155f50a2704bc967aa81fbbb2ab/pytorch_model.bin)
- dreamrun_scan: passed – Own picklescan: no dangerous globals in data.pkl inside the archive (evidence: picklescan 1.0.4 · infected=0 · dangerous=0 · 2026-12-03)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of pytorch_model.bin from the LFS metadata (evidence: 7aef99395c7b7ab5b78b6d00bdf71aebd93a7340b72d614303d598de8f94a10f)
- license: passed – apache-2.0 – licence of the uploaded model (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision bdeaacdf88f7 pinned (evidence: https://huggingface.co/facebook/wav2vec2-large-960h/commit/bdeaacdf88f7a155f50a2704bc967aa81fbbb2ab)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
