# Nemotron Mini 4B – Dreamrun bundle

Small NVIDIA model for simple tool calls.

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
llama-server -m "$HOME/.dream/models/Nemotron-Mini-4B-Instruct-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/Nemotron-Mini-4B-Instruct-GGUF`
- Revision: `fb49cde090c86092d89905bea2ffc41c23c2615e`
- File: `Nemotron-Mini-4B-Instruct-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 2.51 GB
- SHA256: `2bf02846dbd45e9580b9338b90505fb54e00d185713d4b7f06699e2d5d298e48`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 5 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 4 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 5 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: nvidia-open-model-license
- Base model: nvidia/Nemotron-Mini-4B-Instruct
- Licence link: https://huggingface.co/nvidia/Nemotron-Mini-4B-Instruct/blob/791833e92ebddb0bc2c1007f6d2b6764f886a2ae/LICENSE
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/Nemotron-Mini-4B-Instruct-GGUF/blob/fb49cde090c86092d89905bea2ffc41c23c2615e/Nemotron-Mini-4B-Instruct-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 42 metadata entries, no embedded chat template (evidence: GGUF v3 · 42 metadata entries · template=none)
- checksum: passed – SHA256 of Nemotron-Mini-4B-Instruct-Q4_K_M.gguf from the LFS metadata (evidence: 2bf02846dbd45e9580b9338b90505fb54e00d185713d4b7f06699e2d5d298e48)
- license: passed – nvidia-open-model-license – licence of the base model nvidia/Nemotron-Mini-4B-Instruct (evidence: https://huggingface.co/nvidia/Nemotron-Mini-4B-Instruct/blob/791833e92ebddb0bc2c1007f6d2b6764f886a2ae/LICENSE)
- revision_pinned: passed – Revision fb49cde090c8 pinned (evidence: https://huggingface.co/bartowski/Nemotron-Mini-4B-Instruct-GGUF/commit/fb49cde090c86092d89905bea2ffc41c23c2615e)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
