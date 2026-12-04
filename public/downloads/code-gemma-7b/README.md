# CodeGemma 7B IT – Dreamrun bundle

7B CodeGemma with instruction tuning for explanations and smaller changes.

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
llama-server -m "$HOME/.dream/models/codegemma-7b-it-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/codegemma-7b-it-GGUF`
- Revision: `3e388f0aa56214f81baa9a7ee9e1da7889118d82`
- File: `codegemma-7b-it-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 5.33 GB
- SHA256: `71acf09271bd521ee11811d9c463781fdad49b202e6a72b22c816a0d0c6c1a6b`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 9 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 8 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 8 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: gemma
- Licence link: https://ai.google.dev/gemma/terms
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/codegemma-7b-it-GGUF/blob/3e388f0aa56214f81baa9a7ee9e1da7889118d82/codegemma-7b-it-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 24 metadata entries, no embedded chat template (evidence: GGUF v3 · 24 metadata entries · template=none)
- checksum: passed – SHA256 of codegemma-7b-it-Q4_K_M.gguf from the LFS metadata (evidence: 71acf09271bd521ee11811d9c463781fdad49b202e6a72b22c816a0d0c6c1a6b)
- license: passed – gemma – licence of the uploaded model (evidence: https://ai.google.dev/gemma/terms)
- revision_pinned: passed – Revision 3e388f0aa562 pinned (evidence: https://huggingface.co/bartowski/codegemma-7b-it-GGUF/commit/3e388f0aa56214f81baa9a7ee9e1da7889118d82)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
