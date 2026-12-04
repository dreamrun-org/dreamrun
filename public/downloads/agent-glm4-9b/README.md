# GLM-4 9B Chat – Dreamrun bundle

Multilingual chat model with tool use.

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

Install llama.cpp with `brew install llama.cpp` (macOS) or from the releases page, then run:

```bash
llama-server -m "$HOME/.dream/models/glm-4-9b-chat-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/glm-4-9b-chat-GGUF`
- Revision: `74a33eafa149550a60bff0fdafcdd34caa6df9f0`
- File: `glm-4-9b-chat-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 5.82 GB
- SHA256: `aa6cb8f5ef0a70399bdbf92eef566c26c6017ee0b131a424b65b5c757f1c81a2`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 9 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 9 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 8 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: glm-4
- Base model: THUDM/glm-4-9b-chat
- Licence link: https://huggingface.co/THUDM/glm-4-9b-chat/blob/bd8234fe5e0c09c48637a92abb0c797cb5fa0e73/LICENSE
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/glm-4-9b-chat-GGUF/blob/74a33eafa149550a60bff0fdafcdd34caa6df9f0/glm-4-9b-chat-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 38 metadata entries, no embedded chat template (evidence: GGUF v3 · 38 metadata entries · template=none)
- checksum: passed – SHA256 of glm-4-9b-chat-Q4_K_M.gguf from the LFS metadata (evidence: aa6cb8f5ef0a70399bdbf92eef566c26c6017ee0b131a424b65b5c757f1c81a2)
- license: passed – glm-4 – licence of the base model THUDM/glm-4-9b-chat (evidence: https://huggingface.co/THUDM/glm-4-9b-chat/blob/bd8234fe5e0c09c48637a92abb0c797cb5fa0e73/LICENSE)
- revision_pinned: passed – Revision 74a33eafa149 pinned (evidence: https://huggingface.co/bartowski/glm-4-9b-chat-GGUF/commit/74a33eafa149550a60bff0fdafcdd34caa6df9f0)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
