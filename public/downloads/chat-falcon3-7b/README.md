# Falcon3 7B – Dreamrun bundle

TII’s Falcon3 in the 7B instruct variant.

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
llama-server -m "$HOME/.dream/models/Falcon3-7B-Instruct-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/Falcon3-7B-Instruct-GGUF`
- Revision: `808173089c283af58de6ca926db1e591fc89f2ea`
- File: `Falcon3-7B-Instruct-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 4.26 GB
- SHA256: `f25718c3305af9a8b7b3298b6761c4fcc9eebabb5ac4fc3ddb07c8223b8204ea`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 7 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 7 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: falcon-llm-license
- Base model: tiiuae/Falcon3-7B-Instruct
- Licence link: https://falconllm.tii.ae/falcon-terms-and-conditions.html
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/Falcon3-7B-Instruct-GGUF/blob/808173089c283af58de6ca926db1e591fc89f2ea/Falcon3-7B-Instruct-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 43 metadata entries, no embedded chat template (evidence: GGUF v3 · 43 metadata entries · template=none)
- checksum: passed – SHA256 of Falcon3-7B-Instruct-Q4_K_M.gguf from the LFS metadata (evidence: f25718c3305af9a8b7b3298b6761c4fcc9eebabb5ac4fc3ddb07c8223b8204ea)
- license: passed – falcon-llm-license – licence of the base model tiiuae/Falcon3-7B-Instruct (evidence: https://falconllm.tii.ae/falcon-terms-and-conditions.html)
- revision_pinned: passed – Revision 808173089c28 pinned (evidence: https://huggingface.co/bartowski/Falcon3-7B-Instruct-GGUF/commit/808173089c283af58de6ca926db1e591fc89f2ea)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
