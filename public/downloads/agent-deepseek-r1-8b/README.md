# DeepSeek R1 Distill 8B – Dreamrun bundle

A distilled model with visible reasoning steps.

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
llama-server -m "$HOME/.dream/models/DeepSeek-R1-Distill-Llama-8B-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/DeepSeek-R1-Distill-Llama-8B-GGUF`
- Revision: `935d400c2ed1a29cc2a1045df25ec7998fb4dfe4`
- File: `DeepSeek-R1-Distill-Llama-8B-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 4.58 GB
- SHA256: `87bcba20b4846d8dadf753d3ff48f9285d131fc95e3e0e7e934d4f20bc896f5d`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 8 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 7 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: mit
- Base model: deepseek-ai/DeepSeek-R1-Distill-Llama-8B
- Licence link: https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Llama-8B/blob/6a6f4aa4197940add57724a7707d069478df56b1/LICENSE
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/DeepSeek-R1-Distill-Llama-8B-GGUF/blob/935d400c2ed1a29cc2a1045df25ec7998fb4dfe4/DeepSeek-R1-Distill-Llama-8B-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 32 metadata entries, no embedded chat template (evidence: GGUF v3 · 32 metadata entries · template=none)
- checksum: passed – SHA256 of DeepSeek-R1-Distill-Llama-8B-Q4_K_M.gguf from the LFS metadata (evidence: 87bcba20b4846d8dadf753d3ff48f9285d131fc95e3e0e7e934d4f20bc896f5d)
- license: passed – mit – licence of the base model deepseek-ai/DeepSeek-R1-Distill-Llama-8B (evidence: https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Llama-8B/blob/6a6f4aa4197940add57724a7707d069478df56b1/LICENSE)
- revision_pinned: passed – Revision 935d400c2ed1 pinned (evidence: https://huggingface.co/bartowski/DeepSeek-R1-Distill-Llama-8B-GGUF/commit/935d400c2ed1a29cc2a1045df25ec7998fb4dfe4)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
