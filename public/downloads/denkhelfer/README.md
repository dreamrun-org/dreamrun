# Denkhelfer – Dreamrun bundle

A model that writes its intermediate steps out loud – useful for logic and arithmetic.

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
llama-server -m "$HOME/.dream/models/DeepSeek-R1-Distill-Qwen-1.5B-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/DeepSeek-R1-Distill-Qwen-1.5B-GGUF`
- Revision: `9cc28b17e86fa2415fcb070f8ee5ec27c965aa61`
- File: `DeepSeek-R1-Distill-Qwen-1.5B-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 1.12 GB
- SHA256: `1741e5b2d062b07acf048bf0d2c514dadf2a48f94e2b4aa0cfe069af3838ee2f`

## Requirements

- Accelerators: cpu, apple-metal, nvidia-cuda
- RAM: at least 3 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 3 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 4 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: mit
- Base model: deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B
- Licence link: https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B/blob/ad9f0ae0864d7fbcd1cd905e3c6c5b069cc8b562/LICENSE
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/DeepSeek-R1-Distill-Qwen-1.5B-GGUF/blob/9cc28b17e86fa2415fcb070f8ee5ec27c965aa61/DeepSeek-R1-Distill-Qwen-1.5B-Q4_K_M.gguf)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/bartowski/DeepSeek-R1-Distill-Qwen-1.5B-GGUF/blob/9cc28b17e86fa2415fcb070f8ee5ec27c965aa61/DeepSeek-R1-Distill-Qwen-1.5B-Q4_K_M.gguf)
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 30 metadata entries, no embedded chat template (evidence: GGUF v3 · 30 metadata entries · template=none)
- checksum: passed – SHA256 of DeepSeek-R1-Distill-Qwen-1.5B-Q4_K_M.gguf from the LFS metadata (evidence: 1741e5b2d062b07acf048bf0d2c514dadf2a48f94e2b4aa0cfe069af3838ee2f)
- license: passed – mit – licence of the base model deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B (evidence: https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B/blob/ad9f0ae0864d7fbcd1cd905e3c6c5b069cc8b562/LICENSE)
- revision_pinned: passed – Revision 9cc28b17e86f pinned (evidence: https://huggingface.co/bartowski/DeepSeek-R1-Distill-Qwen-1.5B-GGUF/commit/9cc28b17e86fa2415fcb070f8ee5ec27c965aa61)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
