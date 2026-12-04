# Phi-3.5 Mini (Code) – Dreamrun bundle

A 3.8B model that also explains well outside of code.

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
llama-server -m "$HOME/.dream/models/Phi-3.5-mini-instruct-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/Phi-3.5-mini-instruct-GGUF`
- Revision: `6d70da17e749a471ccb62ade694486011a75cda3`
- File: `Phi-3.5-mini-instruct-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 2.39 GB
- SHA256: `e4165e3a71af97f1b4820da61079826d8752a2088e313af0c7d346796c38eff5`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 5 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 4 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 5 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: mit
- Base model: microsoft/Phi-3.5-mini-instruct
- Licence link: https://huggingface.co/microsoft/Phi-3.5-mini-instruct/blob/2fe192450127e6a83f7441aef6e3ca586c338b77/LICENSE
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/Phi-3.5-mini-instruct-GGUF/blob/6d70da17e749a471ccb62ade694486011a75cda3/Phi-3.5-mini-instruct-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 40 metadata entries, chat template checked (430 characters) (evidence: GGUF v3 · template=430 chars · suspicious=none)
- checksum: passed – SHA256 of Phi-3.5-mini-instruct-Q4_K_M.gguf from the LFS metadata (evidence: e4165e3a71af97f1b4820da61079826d8752a2088e313af0c7d346796c38eff5)
- license: passed – mit – licence of the base model microsoft/Phi-3.5-mini-instruct (evidence: https://huggingface.co/microsoft/Phi-3.5-mini-instruct/blob/2fe192450127e6a83f7441aef6e3ca586c338b77/LICENSE)
- revision_pinned: passed – Revision 6d70da17e749 pinned (evidence: https://huggingface.co/bartowski/Phi-3.5-mini-instruct-GGUF/commit/6d70da17e749a471ccb62ade694486011a75cda3)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
