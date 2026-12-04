# Codestral 22B – Dreamrun bundle

Mistral's 22B coder for multilingual projects.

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
llama-server -m "$HOME/.dream/models/Codestral-22B-v0.1-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/Codestral-22B-v0.1-GGUF`
- Revision: `0e6abe14d6aeaf2c99d5dc9973205e8e38692d90`
- File: `Codestral-22B-v0.1-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 13.34 GB
- SHA256: `003e48ed892850b80994fcddca2bd6b833b092a4ef2db2853c33a3144245e06c`

## Requirements

- Accelerators: nvidia-cuda, apple-metal, cpu
- RAM: at least 20 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 32 GB RAM
- VRAM: at least 19 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 16 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: mnpl
- Base model: mistralai/Codestral-22B-v0.1
- Licence link: https://mistral.ai/licences/MNPL-0.1.md
- Commercial use: no

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/Codestral-22B-v0.1-GGUF/blob/0e6abe14d6aeaf2c99d5dc9973205e8e38692d90/Codestral-22B-v0.1-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 27 metadata entries, no embedded chat template (evidence: GGUF v3 · 27 metadata entries · template=none)
- checksum: passed – SHA256 of Codestral-22B-v0.1-Q4_K_M.gguf from the LFS metadata (evidence: 003e48ed892850b80994fcddca2bd6b833b092a4ef2db2853c33a3144245e06c)
- license: passed – mnpl – licence of the base model mistralai/Codestral-22B-v0.1 (evidence: https://mistral.ai/licences/MNPL-0.1.md)
- revision_pinned: passed – Revision 0e6abe14d6ae pinned (evidence: https://huggingface.co/bartowski/Codestral-22B-v0.1-GGUF/commit/0e6abe14d6aeaf2c99d5dc9973205e8e38692d90)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
