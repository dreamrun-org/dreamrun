# Qwen 3B Chat – Dreamrun bundle

The middle size of the Qwen2.5 family: noticeably more fluent than the small variants and still usable on machines without a dedicated GPU..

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
llama-server -m "$HOME/.dream/models/qwen2.5-3b-instruct-q4_k_m.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `Qwen/Qwen2.5-3B-Instruct-GGUF`
- Revision: `7dabda4d13d513e3e842b20f0d435c732f172cbe`
- File: `qwen2.5-3b-instruct-q4_k_m.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 1.96 GB
- SHA256: `626b4a6678b86442240e33df819e00132d3ba7dddfe1cdc4fbb18e0a9615c62d`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 4 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 4 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 4 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: qwen-research
- Base model: Qwen/Qwen2.5-3B-Instruct
- Licence link: https://huggingface.co/Qwen/Qwen2.5-3B-Instruct/blob/aa8e72537993ba99e69dfaafa59ed015b17504d1/LICENSE
- Commercial use: no

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/Qwen/Qwen2.5-3B-Instruct-GGUF/blob/7dabda4d13d513e3e842b20f0d435c732f172cbe/qwen2.5-3b-instruct-q4_k_m.gguf)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/Qwen/Qwen2.5-3B-Instruct-GGUF/blob/7dabda4d13d513e3e842b20f0d435c732f172cbe/qwen2.5-3b-instruct-q4_k_m.gguf)
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 26 metadata entries, no embedded chat template (evidence: GGUF v3 · 26 metadata entries · template=none)
- checksum: passed – SHA256 of qwen2.5-3b-instruct-q4_k_m.gguf from the LFS metadata (evidence: 626b4a6678b86442240e33df819e00132d3ba7dddfe1cdc4fbb18e0a9615c62d)
- license: passed – qwen-research – licence of the base model Qwen/Qwen2.5-3B-Instruct (evidence: https://huggingface.co/Qwen/Qwen2.5-3B-Instruct/blob/aa8e72537993ba99e69dfaafa59ed015b17504d1/LICENSE)
- revision_pinned: passed – Revision 7dabda4d13d5 pinned (evidence: https://huggingface.co/Qwen/Qwen2.5-3B-Instruct-GGUF/commit/7dabda4d13d513e3e842b20f0d435c732f172cbe)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
