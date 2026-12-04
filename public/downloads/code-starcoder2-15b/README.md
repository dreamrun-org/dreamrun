# StarCoder2 15B – Dreamrun bundle

A 15B model trained on permissively licensed code.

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
llama-server -m "$HOME/.dream/models/ggml-starcoder2-15b-q4_k.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `dranger003/starcoder2-15b-GGUF`
- Revision: `652898e2235cd61c5648fefb4e03e66a434f8b4d`
- File: `ggml-starcoder2-15b-q4_k.gguf`
- Format: gguf
- Quantisation: Q4_K
- Size: 9.86 GB
- SHA256: `b8f1f53fd8888116f8710cf51ca246f993fafc584f80ec6a7f4d673ddd289c0c`

## Requirements

- Accelerators: nvidia-cuda, apple-metal, cpu
- RAM: at least 15 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 32 GB RAM
- VRAM: at least 14 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 12 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: bigcode-openrail-m
- Licence link: https://huggingface.co/spaces/bigcode/bigcode-model-license-agreement
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/dranger003/starcoder2-15b-GGUF/blob/652898e2235cd61c5648fefb4e03e66a434f8b4d/ggml-starcoder2-15b-q4_k.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-04)
- gguf_metadata: passed – GGUF v3: 20 metadata entries, no embedded chat template (evidence: GGUF v3 · 20 metadata entries · template=none)
- checksum: passed – SHA256 of ggml-starcoder2-15b-q4_k.gguf from the LFS metadata (evidence: b8f1f53fd8888116f8710cf51ca246f993fafc584f80ec6a7f4d673ddd289c0c)
- license: passed – bigcode-openrail-m – licence of the uploaded model (evidence: https://huggingface.co/spaces/bigcode/bigcode-model-license-agreement)
- revision_pinned: passed – Revision 652898e2235c pinned (evidence: https://huggingface.co/dranger003/starcoder2-15b-GGUF/commit/652898e2235cd61c5648fefb4e03e66a434f8b4d)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
