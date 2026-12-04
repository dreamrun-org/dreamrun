# Granite Code 8B – Dreamrun bundle

IBM's 8B code model for enterprise repositories.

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
llama-server -m "$HOME/.dream/models/granite-8b-code-instruct.Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `YorkieOH10/granite-8b-code-instruct-Q4_K_M-GGUF`
- Revision: `8af5f40b2bbb47531405ba675011389179a09727`
- File: `granite-8b-code-instruct.Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 4.88 GB
- SHA256: `27ec5fcf243132bdc4dba0d4d88c448a41c0f68c88ba7b66ebe733bbdcca80d6`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 8 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 8 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: apache-2.0
- Base model: ibm-granite/granite-8b-code-base
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/YorkieOH10/granite-8b-code-instruct-Q4_K_M-GGUF/blob/8af5f40b2bbb47531405ba675011389179a09727/granite-8b-code-instruct.Q4_K_M.gguf)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/YorkieOH10/granite-8b-code-instruct-Q4_K_M-GGUF/blob/8af5f40b2bbb47531405ba675011389179a09727/granite-8b-code-instruct.Q4_K_M.gguf)
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 24 metadata entries, chat template checked (376 characters) (evidence: GGUF v3 · template=376 chars · suspicious=none)
- checksum: passed – SHA256 of granite-8b-code-instruct.Q4_K_M.gguf from the LFS metadata (evidence: 27ec5fcf243132bdc4dba0d4d88c448a41c0f68c88ba7b66ebe733bbdcca80d6)
- license: passed – apache-2.0 – licence of the base model ibm-granite/granite-8b-code-base (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision 8af5f40b2bbb pinned (evidence: https://huggingface.co/YorkieOH10/granite-8b-code-instruct-Q4_K_M-GGUF/commit/8af5f40b2bbb47531405ba675011389179a09727)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
