# Stimme – Dreamrun bundle

Text to speech in real time with an 82-million-parameter model.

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

- Repository: `hexgrad/Kokoro-82M`
- Revision: `f3ff3571791e39611d31c381e3a41a3af07b4987`
- File: `kokoro-v1_0.pth`
- Format: pytorch
- Quantisation: F32
- Size: 0.33 GB
- SHA256: `496dba118d1a58f5f3db2efc88dbdc216e0483fc89fe6e47ee1f2c53f18ad1e4`

## Requirements

- Accelerators: cpu, apple-metal, nvidia-cuda
- RAM: at least 2 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 1 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 3 GB for download and cache

## Licences

- Code licence: Apache-2.0
- Model licence: apache-2.0
- Base model: yl4579/StyleTTS2-LJSpeech
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: failed – Pickle container (Torch ZIP) in a .pth file – loading it can execute code (evidence: https://huggingface.co/hexgrad/Kokoro-82M/blob/f3ff3571791e39611d31c381e3a41a3af07b4987/kokoro-v1_0.pth)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own picklescan: no dangerous globals in data.pkl inside the archive (evidence: picklescan 1.0.4 · infected=0 · dangerous=0 · 2026-12-03)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of kokoro-v1_0.pth from the LFS metadata (evidence: 496dba118d1a58f5f3db2efc88dbdc216e0483fc89fe6e47ee1f2c53f18ad1e4)
- license: passed – apache-2.0 – licence of the uploaded model (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision f3ff3571791e pinned (evidence: https://huggingface.co/hexgrad/Kokoro-82M/commit/f3ff3571791e39611d31c381e3a41a3af07b4987)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
