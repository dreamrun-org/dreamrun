# Falcon 3 10B – Dreamrun bundle

A 10B model from the UAE with an open licence.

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
llama-server -m "$HOME/.dream/models/Falcon3-10B-Instruct-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/Falcon3-10B-Instruct-GGUF`
- Revision: `a826d55e0af24842680260d23f7221b6138c342a`
- File: `Falcon3-10B-Instruct-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 5.86 GB
- SHA256: `0a33327bd71e1788a8e9f17889824a17a65efd3f96a4b2a5e2bc6ff2f39b8241`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 9 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 9 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 8 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: falcon-llm-license
- Base model: tiiuae/Falcon3-10B-Instruct
- Licence link: https://falconllm.tii.ae/falcon-terms-and-conditions.html
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/Falcon3-10B-Instruct-GGUF/blob/a826d55e0af24842680260d23f7221b6138c342a/Falcon3-10B-Instruct-Q4_K_M.gguf)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/bartowski/Falcon3-10B-Instruct-GGUF/blob/a826d55e0af24842680260d23f7221b6138c342a/Falcon3-10B-Instruct-Q4_K_M.gguf)
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 42 metadata entries, no embedded chat template (evidence: GGUF v3 · 42 metadata entries · template=none)
- checksum: passed – SHA256 of Falcon3-10B-Instruct-Q4_K_M.gguf from the LFS metadata (evidence: 0a33327bd71e1788a8e9f17889824a17a65efd3f96a4b2a5e2bc6ff2f39b8241)
- license: passed – falcon-llm-license – licence of the base model tiiuae/Falcon3-10B-Instruct (evidence: https://falconllm.tii.ae/falcon-terms-and-conditions.html)
- revision_pinned: passed – Revision a826d55e0af2 pinned (evidence: https://huggingface.co/bartowski/Falcon3-10B-Instruct-GGUF/commit/a826d55e0af24842680260d23f7221b6138c342a)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
