# DeepSeek Coder V2 Lite – Dreamrun bundle

An MoE coder with 16B total parameters, only a few active per token.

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
llama-server -m "$HOME/.dream/models/DeepSeek-Coder-V2-Lite-Instruct-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/DeepSeek-Coder-V2-Lite-Instruct-GGUF`
- Revision: `8f248fa2072348f77a8bc37754e470de1f61866e`
- File: `DeepSeek-Coder-V2-Lite-Instruct-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 10.36 GB
- SHA256: `603bd3f8a0281d16571da7c08bd661ee17ff0d1be6fcbd1b42242da257ef0bb8`

## Requirements

- Accelerators: nvidia-cuda, apple-metal, cpu
- RAM: at least 15 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 32 GB RAM
- VRAM: at least 15 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 13 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: deepseek-license
- Licence link: LICENSE
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/DeepSeek-Coder-V2-Lite-Instruct-GGUF/blob/8f248fa2072348f77a8bc37754e470de1f61866e/DeepSeek-Coder-V2-Lite-Instruct-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 42 metadata entries, chat template checked (459 characters) (evidence: GGUF v3 · template=459 chars · suspicious=none)
- checksum: passed – SHA256 of DeepSeek-Coder-V2-Lite-Instruct-Q4_K_M.gguf from the LFS metadata (evidence: 603bd3f8a0281d16571da7c08bd661ee17ff0d1be6fcbd1b42242da257ef0bb8)
- license: passed – deepseek-license – licence of the uploaded model (evidence: LICENSE)
- revision_pinned: passed – Revision 8f248fa20723 pinned (evidence: https://huggingface.co/bartowski/DeepSeek-Coder-V2-Lite-Instruct-GGUF/commit/8f248fa2072348f77a8bc37754e470de1f61866e)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
