# CodeLlama 7B Instruct – Dreamrun bundle

CodeLlama 7B as a solid base for Python and C++.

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
llama-server -m "$HOME/.dream/models/codellama-7b-instruct.Q4_K_M.gguf" --ctx-size 8192 --host 127.0.0.1 --port 8080
```

## Model

- Repository: `TheBloke/CodeLlama-7B-Instruct-GGUF`
- Revision: `2f064ee0c6ae3f025ec4e392c6ba5dd049c77969`
- File: `codellama-7b-instruct.Q4_K_M.gguf`
- Format: gguf
- Quantisation: Q4_K_M
- Size: 4.08 GB
- SHA256: `0701500c591c2c1b910516658e58044cdfa07b2e8b5a2e3b6808d983441daf1a`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 7 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 16 GB RAM
- VRAM: at least 7 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 7 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: llama2
- Base model: codellama/CodeLlama-7b-instruct-hf
- Licence link: https://huggingface.co/codellama/CodeLlama-7b-instruct-hf/blob/22cb240e0292b0b5ab4c17ccd97aa3a2f799cbed/LICENSE
- Commercial use: yes_with_conditions

Please read the licence before commercial use. / Bitte die Lizenz vor gewerblicher Nutzung lesen.

## Verification

- format: passed – GGUF container – not a pickle format (evidence: https://huggingface.co/TheBloke/CodeLlama-7B-Instruct-GGUF/blob/2f064ee0c6ae3f025ec4e392c6ba5dd049c77969/codellama-7b-instruct.Q4_K_M.gguf)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/TheBloke/CodeLlama-7B-Instruct-GGUF/blob/2f064ee0c6ae3f025ec4e392c6ba5dd049c77969/codellama-7b-instruct.Q4_K_M.gguf)
- dreamrun_scan: passed – Own scan: GGUF file, no pickle payload (evidence: dreamrun-scan v1 · magic=gguf · pickle=false · 2026-12-03)
- gguf_metadata: passed – GGUF v2: 20 metadata entries, no embedded chat template (evidence: GGUF v2 · 20 metadata entries · template=none)
- checksum: passed – SHA256 of codellama-7b-instruct.Q4_K_M.gguf from the LFS metadata (evidence: 0701500c591c2c1b910516658e58044cdfa07b2e8b5a2e3b6808d983441daf1a)
- license: passed – llama2 – licence of the base model codellama/CodeLlama-7b-instruct-hf (evidence: https://huggingface.co/codellama/CodeLlama-7b-instruct-hf/blob/22cb240e0292b0b5ab4c17ccd97aa3a2f799cbed/LICENSE)
- revision_pinned: passed – Revision 2f064ee0c6ae pinned (evidence: https://huggingface.co/TheBloke/CodeLlama-7B-Instruct-GGUF/commit/2f064ee0c6ae3f025ec4e392c6ba5dd049c77969)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
