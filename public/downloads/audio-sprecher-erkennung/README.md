# Sprecher-Erkennung – Dreamrun bundle

Voice embeddings for comparing and separating speakers.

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

> **No pinned model file.** This bundle is a documented starting point; follow `dream.yaml` and the project README to pick and pin a model. / **Keine feste Modelldatei.** Dieses Bundle ist ein dokumentierter Ausgangspunkt; wähle und fixiere ein Modell anhand von `dream.yaml`.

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

- Repository: `speechbrain/spkrec-ecapa-voxceleb`
- Revision: `0f99f2d0ebe89ac095bcc5903c4dd8f72b367286`
- File: `embedding_model.ckpt`
- Format: pytorch
- Size: 0.08 GB
- SHA256: not available from the Hub API

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 2 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 1 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 3 GB for download and cache

## Licences

- Code licence: Apache-2.0
- Model licence: apache-2.0
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: failed – Pickle container (Torch ZIP) in a .ckpt file – loading it can execute code (evidence: https://huggingface.co/speechbrain/spkrec-ecapa-voxceleb/blob/0f99f2d0ebe89ac095bcc5903c4dd8f72b367286/embedding_model.ckpt)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/speechbrain/spkrec-ecapa-voxceleb/blob/0f99f2d0ebe89ac095bcc5903c4dd8f72b367286/embedding_model.ckpt)
- dreamrun_scan: unavailable – Own scan could not read the pickle payload (ZIP-Ende nicht lesbar)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: unavailable – No LFS checksum available from the Hub API
- license: passed – apache-2.0 – licence of the uploaded model (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision 0f99f2d0ebe8 pinned (evidence: https://huggingface.co/speechbrain/spkrec-ecapa-voxceleb/commit/0f99f2d0ebe89ac095bcc5903c4dd8f72b367286)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
