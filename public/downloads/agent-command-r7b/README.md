# Command R7B – Dreamrun bundle

Cohere’s compact RAG and tool model.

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
llama-server -m "$HOME/.dream/models/c4ai-command-r7b-12-2024-Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `bartowski/c4ai-command-r7b-12-2024-GGUF`
- Revision: `bfc7a934c45cb839d84c8ca01d87f1cfa51aaa3f`
- File: `c4ai-command-r7b-12-2024-Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 4.71 GB
- SHA256: `0653c1915f7e4819a980deea8e9ba86b0a78cbb283712785cbf091c3ffbe3b13`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 8 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 7 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: cc-by-nc-4.0
- Base model: CohereForAI/c4ai-command-r7b-12-2024
- Licence link: https://creativecommons.org/licenses/by-nc/4.0/
- Commercial use: no

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/bartowski/c4ai-command-r7b-12-2024-GGUF/blob/bfc7a934c45cb839d84c8ca01d87f1cfa51aaa3f/c4ai-command-r7b-12-2024-Q4_K_M.gguf)
- hf_security_scan: unavailable – Hugging Face has not finished a scan for this repository yet
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v3: 44 metadata entries, no embedded chat template (evidence: GGUF v3 · 44 metadata entries · template=none)
- checksum: passed – SHA256 of c4ai-command-r7b-12-2024-Q4_K_M.gguf from the LFS metadata (evidence: 0653c1915f7e4819a980deea8e9ba86b0a78cbb283712785cbf091c3ffbe3b13)
- license: passed – cc-by-nc-4.0 – licence of the base model CohereForAI/c4ai-command-r7b-12-2024 (evidence: https://creativecommons.org/licenses/by-nc/4.0/)
- revision_pinned: passed – Revision bfc7a934c45c pinned (evidence: https://huggingface.co/bartowski/c4ai-command-r7b-12-2024-GGUF/commit/bfc7a934c45cb839d84c8ca01d87f1cfa51aaa3f)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
