# R1 Distill Qwen 7B – Dreamrun bundle

A DeepSeek-R1 distillation on a Qwen base.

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
llama-server -m "$HOME/.dream/models/DeepSeek-R1-Distill-Qwen-7B-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/DeepSeek-R1-Distill-Qwen-7B-GGUF`
- Revision: `361004151d4f4f6b446dc5e6d46fbf4422a80d5f`
- File: `DeepSeek-R1-Distill-Qwen-7B-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 4.36 GB
- SHA256: `731ece8d06dc7eda6f6572997feb9ee1258db0784827e642909d9b565641937b`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 7 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 7 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: mit
- Base model: deepseek-ai/DeepSeek-R1-Distill-Qwen-7B
- Licence link: https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-7B/blob/916b56a44061fd5cd7d6a8fb632557ed4f724f60/LICENSE
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/DeepSeek-R1-Distill-Qwen-7B-GGUF/blob/361004151d4f4f6b446dc5e6d46fbf4422a80d5f/DeepSeek-R1-Distill-Qwen-7B-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 30 metadata entries, no embedded chat template (evidence: GGUF v3 · 30 metadata entries · template=none)
- checksum: passed – SHA256 of DeepSeek-R1-Distill-Qwen-7B-Q4_K_M.gguf from the LFS metadata (evidence: 731ece8d06dc7eda6f6572997feb9ee1258db0784827e642909d9b565641937b)
- license: passed – mit – licence of the base model deepseek-ai/DeepSeek-R1-Distill-Qwen-7B (evidence: https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-7B/blob/916b56a44061fd5cd7d6a8fb632557ed4f724f60/LICENSE)
- revision_pinned: passed – Revision 361004151d4f pinned (evidence: https://huggingface.co/bartowski/DeepSeek-R1-Distill-Qwen-7B-GGUF/commit/361004151d4f4f6b446dc5e6d46fbf4422a80d5f)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
