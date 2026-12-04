# CodeLlama 13B Instruct – Dreamrun bundle

13B CodeLlama for longer files and explanations.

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
llama-server -m "$HOME/.dream/models/codellama-13b-instruct.Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `TheBloke/CodeLlama-13B-Instruct-GGUF`
- Revision: `82f1dd9567b9b20b7e8f8aa9ecf3d2f121e5d415`
- File: `codellama-13b-instruct.Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 7.87 GB
- SHA256: `48cc5600c5e35b1226208a53b1871f50efb15764232babaef23e2264c285d7d9`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 12 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 12 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 10 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: llama2
- Base model: codellama/CodeLlama-13b-Instruct-hf
- Licence link: https://huggingface.co/codellama/CodeLlama-13b-Instruct-hf/blob/745795438019e47e4dad1347a0093e11deee4c68/LICENSE
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/TheBloke/CodeLlama-13B-Instruct-GGUF/blob/82f1dd9567b9b20b7e8f8aa9ecf3d2f121e5d415/codellama-13b-instruct.Q4_K_M.gguf)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/TheBloke/CodeLlama-13B-Instruct-GGUF/blob/82f1dd9567b9b20b7e8f8aa9ecf3d2f121e5d415/codellama-13b-instruct.Q4_K_M.gguf)
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v2: 20 metadata entries, no embedded chat template (evidence: GGUF v2 · 20 metadata entries · template=none)
- checksum: passed – SHA256 of codellama-13b-instruct.Q4_K_M.gguf from the LFS metadata (evidence: 48cc5600c5e35b1226208a53b1871f50efb15764232babaef23e2264c285d7d9)
- license: passed – llama2 – licence of the base model codellama/CodeLlama-13b-Instruct-hf (evidence: https://huggingface.co/codellama/CodeLlama-13b-Instruct-hf/blob/745795438019e47e4dad1347a0093e11deee4c68/LICENSE)
- revision_pinned: passed – Revision 82f1dd9567b9 pinned (evidence: https://huggingface.co/TheBloke/CodeLlama-13B-Instruct-GGUF/commit/82f1dd9567b9b20b7e8f8aa9ecf3d2f121e5d415)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
