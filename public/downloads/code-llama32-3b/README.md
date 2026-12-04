# Llama 3.2 3B (Code) – Dreamrun bundle

A 3B instruct model for short code questions and explanations.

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
llama-server -m "$HOME/.dream/models/Llama-3.2-3B-Instruct-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/Llama-3.2-3B-Instruct-GGUF`
- Revision: `5ab33fa94d1d04e903623ae72c95d1696f09f9e8`
- File: `Llama-3.2-3B-Instruct-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 2.02 GB
- SHA256: `6c1a2b41161032677be168d354123594c0e6e67d2b9227c84f296ad037c728ff`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 4 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 4 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 5 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: llama3.2
- Base model: meta-llama/Llama-3.2-3B-Instruct
- Licence link: https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct/blob/0cb88a4f764b7a12671c53f0838cd831a0843b95/LICENSE.txt
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/Llama-3.2-3B-Instruct-GGUF/blob/5ab33fa94d1d04e903623ae72c95d1696f09f9e8/Llama-3.2-3B-Instruct-Q4_K_M.gguf)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/bartowski/Llama-3.2-3B-Instruct-GGUF/blob/5ab33fa94d1d04e903623ae72c95d1696f09f9e8/Llama-3.2-3B-Instruct-Q4_K_M.gguf)
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 35 metadata entries, no embedded chat template (evidence: GGUF v3 · 35 metadata entries · template=none)
- checksum: passed – SHA256 of Llama-3.2-3B-Instruct-Q4_K_M.gguf from the LFS metadata (evidence: 6c1a2b41161032677be168d354123594c0e6e67d2b9227c84f296ad037c728ff)
- license: passed – llama3.2 – licence of the base model meta-llama/Llama-3.2-3B-Instruct (evidence: https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct/blob/0cb88a4f764b7a12671c53f0838cd831a0843b95/LICENSE.txt)
- revision_pinned: passed – Revision 5ab33fa94d1d pinned (evidence: https://huggingface.co/bartowski/Llama-3.2-3B-Instruct-GGUF/commit/5ab33fa94d1d04e903623ae72c95d1696f09f9e8)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
