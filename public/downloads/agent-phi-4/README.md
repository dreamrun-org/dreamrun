# Phi-4 14B – Dreamrun bundle

A compact 14B model focused on reasoning.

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
llama-server -m "$HOME/.dream/models/phi-4-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/phi-4-GGUF`
- Revision: `19cd65f97c2f1712a81c506611d3f9c94b16a1e1`
- File: `phi-4-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 8.43 GB
- SHA256: `009aba717c09d4a35890c7d35eb59d54e1dba884c7c526e7197d9c13ab5911d9`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 13 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 32 GB RAM
- VRAM: at least 12 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 11 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: mit
- Base model: microsoft/phi-4
- Licence link: https://huggingface.co/microsoft/phi-4/blob/2db69c1c3e91a05d2c64a3185acfbaf36f744e25/LICENSE
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/phi-4-GGUF/blob/19cd65f97c2f1712a81c506611d3f9c94b16a1e1/phi-4-Q4_K_M.gguf)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/bartowski/phi-4-GGUF/blob/19cd65f97c2f1712a81c506611d3f9c94b16a1e1/phi-4-Q4_K_M.gguf)
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 37 metadata entries, chat template checked (462 characters) (evidence: GGUF v3 · template=462 chars · suspicious=none)
- checksum: passed – SHA256 of phi-4-Q4_K_M.gguf from the LFS metadata (evidence: 009aba717c09d4a35890c7d35eb59d54e1dba884c7c526e7197d9c13ab5911d9)
- license: passed – mit – licence of the base model microsoft/phi-4 (evidence: https://huggingface.co/microsoft/phi-4/blob/2db69c1c3e91a05d2c64a3185acfbaf36f744e25/LICENSE)
- revision_pinned: passed – Revision 19cd65f97c2f pinned (evidence: https://huggingface.co/bartowski/phi-4-GGUF/commit/19cd65f97c2f1712a81c506611d3f9c94b16a1e1)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
