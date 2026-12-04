# StarCoder2 7B – Dreamrun bundle

The official StarCoder2 7B in safetensors for your own scripts.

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
# engine: manual
```

## Model

- Repository: `bigcode/starcoder2-7b`
- Revision: `bb9afde76d7945da5745592525db122d4d729eb1`
- File: `model-00001-of-00003.safetensors`
- Format: safetensors
- Size: 14.35 GB
- SHA256: `a8af6f18f9527fece36992ca3cda7ea257f37839539d26f5bf42997edfe3e3f5`

## Requirements

- Accelerators: nvidia-cuda, apple-metal, cpu
- RAM: at least 21 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 32 GB RAM
- VRAM: at least 20 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 17 GB for download and cache

## Licences

- Code licence: unknown
- Model licence: bigcode-openrail-m
- Licence link: https://huggingface.co/spaces/bigcode/bigcode-model-license-agreement
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/bigcode/starcoder2-7b/blob/bb9afde76d7945da5745592525db122d4d729eb1/model-00001-of-00003.safetensors)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-03)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of model-00001-of-00003.safetensors from the LFS metadata (evidence: a8af6f18f9527fece36992ca3cda7ea257f37839539d26f5bf42997edfe3e3f5)
- license: passed – bigcode-openrail-m – licence of the uploaded model (evidence: https://huggingface.co/spaces/bigcode/bigcode-model-license-agreement)
- revision_pinned: passed – Revision bb9afde76d79 pinned (evidence: https://huggingface.co/bigcode/starcoder2-7b/commit/bb9afde76d7945da5745592525db122d4d729eb1)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
