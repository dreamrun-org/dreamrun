# Llama 3.1 8B Instruct – Dreamrun bundle

Meta reference model with a clean tool-calling format.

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
llama-server -m "$HOME/.dream/models/Meta-Llama-3.1-8B-Instruct-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/Meta-Llama-3.1-8B-Instruct-GGUF`
- Revision: `bf5b95e96dac0462e2a09145ec66cae9a3f12067`
- File: `Meta-Llama-3.1-8B-Instruct-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 4.58 GB
- SHA256: `7b064f5842bf9532c91456deda288a1b672397a54fa729aa665952863033557c`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 8 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 7 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: llama3.1
- Base model: meta-llama/Meta-Llama-3.1-8B-Instruct
- Licence link: https://huggingface.co/meta-llama/Meta-Llama-3.1-8B-Instruct/blob/0e9e39f249a16976918f6564b8830bc894c89659/LICENSE
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/Meta-Llama-3.1-8B-Instruct-GGUF/blob/bf5b95e96dac0462e2a09145ec66cae9a3f12067/Meta-Llama-3.1-8B-Instruct-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 33 metadata entries, no embedded chat template (evidence: GGUF v3 · 33 metadata entries · template=none)
- checksum: passed – SHA256 of Meta-Llama-3.1-8B-Instruct-Q4_K_M.gguf from the LFS metadata (evidence: 7b064f5842bf9532c91456deda288a1b672397a54fa729aa665952863033557c)
- license: passed – llama3.1 – licence of the base model meta-llama/Meta-Llama-3.1-8B-Instruct (evidence: https://huggingface.co/meta-llama/Meta-Llama-3.1-8B-Instruct/blob/0e9e39f249a16976918f6564b8830bc894c89659/LICENSE)
- revision_pinned: passed – Revision bf5b95e96dac pinned (evidence: https://huggingface.co/bartowski/Meta-Llama-3.1-8B-Instruct-GGUF/commit/bf5b95e96dac0462e2a09145ec66cae9a3f12067)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
