# CodeGemma 2B – Dreamrun bundle

A 2B model for fill-in-the-middle and short code completion.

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
llama-server -m "$HOME/.dream/models/codegemma-2b-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/codegemma-2b-GGUF`
- Revision: `4c371c2e831eebf3de95e32c841c8b38d4d9502e`
- File: `codegemma-2b-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 1.63 GB
- SHA256: `4747caaf4dc51a6e7ad6df5fe26f4c485d847998bd58933eaf011f76e5273c14`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 4 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 3 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 4 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: gemma
- Licence link: https://ai.google.dev/gemma/terms
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/codegemma-2b-GGUF/blob/4c371c2e831eebf3de95e32c841c8b38d4d9502e/codegemma-2b-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 23 metadata entries, no embedded chat template (evidence: GGUF v3 · 23 metadata entries · template=none)
- checksum: passed – SHA256 of codegemma-2b-Q4_K_M.gguf from the LFS metadata (evidence: 4747caaf4dc51a6e7ad6df5fe26f4c485d847998bd58933eaf011f76e5273c14)
- license: passed – gemma – licence of the uploaded model (evidence: https://ai.google.dev/gemma/terms)
- revision_pinned: passed – Revision 4c371c2e831e pinned (evidence: https://huggingface.co/bartowski/codegemma-2b-GGUF/commit/4c371c2e831eebf3de95e32c841c8b38d4d9502e)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
