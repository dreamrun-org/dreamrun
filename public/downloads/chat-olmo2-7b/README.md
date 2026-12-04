# OLMo 2 7B – Dreamrun bundle

OLMo 2 from Allen AI, trained fully in the open.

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
llama-server -m "$HOME/.dream/models/OLMo-2-1124-7B-Instruct-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/OLMo-2-1124-7B-Instruct-GGUF`
- Revision: `01a56cca7da47f11851889af56ec36a9e75ceac8`
- File: `OLMo-2-1124-7B-Instruct-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 4.16 GB
- SHA256: `88790198b8ab4f251b5b462756adc0265b3f6b9d9d87708d847645d9568bf168`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 7 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 7 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: apache-2.0
- Base model: allenai/OLMo-2-1124-7B-Instruct
- Licence link: https://www.apache.org/licenses/LICENSE-2.0
- Commercial use: yes

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/OLMo-2-1124-7B-Instruct-GGUF/blob/01a56cca7da47f11851889af56ec36a9e75ceac8/OLMo-2-1124-7B-Instruct-Q4_K_M.gguf)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/bartowski/OLMo-2-1124-7B-Instruct-GGUF/blob/01a56cca7da47f11851889af56ec36a9e75ceac8/OLMo-2-1124-7B-Instruct-Q4_K_M.gguf)
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 42 metadata entries, chat template checked (508 characters) (evidence: GGUF v3 · template=508 chars · suspicious=none)
- checksum: passed – SHA256 of OLMo-2-1124-7B-Instruct-Q4_K_M.gguf from the LFS metadata (evidence: 88790198b8ab4f251b5b462756adc0265b3f6b9d9d87708d847645d9568bf168)
- license: passed – apache-2.0 – licence of the base model allenai/OLMo-2-1124-7B-Instruct (evidence: https://www.apache.org/licenses/LICENSE-2.0)
- revision_pinned: passed – Revision 01a56cca7da4 pinned (evidence: https://huggingface.co/bartowski/OLMo-2-1124-7B-Instruct-GGUF/commit/01a56cca7da47f11851889af56ec36a9e75ceac8)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
