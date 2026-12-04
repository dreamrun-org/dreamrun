# Denkverstärker – Dreamrun bundle

Several attempts, majority vote and critique – more quality from the same model.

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
# engine: manual
```

## Model

- Repository: `–`
- Revision: `–`
- File: `–`
- Format: –
- Size: 0 GB
- SHA256: not available from the Hub API

## Requirements

- Accelerators: cpu
- RAM: at least 1 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 1 GB RAM
- Disk: about 2 GB for download and cache

## Licences

- Code licence: unknown
- Model licence: unknown
- Commercial use: check

## Verification


Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
