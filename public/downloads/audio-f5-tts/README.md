# F5-TTS – Dreamrun bundle

Flow-matching TTS with voice cloning from reference audio.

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

Install the runtime named in `dream.yaml` and follow its documentation.

```bash
# engine: python
```

## Model

- Repository: `SWivid/F5-TTS`
- Revision: `84e5a410d9cead4de2f847e7c9369a6440bdfaca`
- File: `F5TTS_Base/model_1200000.safetensors`
- Format: safetensors
- Size: 1.35 GB
- SHA256: `4180310f91d592cee4bc14998cd37c781f779cf105e8ca8744d9bd48ca7046ae`

## Requirements

- Accelerators: apple-metal, nvidia-cuda, cpu
- RAM: at least 3 GB free (weights × 1.35 + 1 GB, rounded up)
- Recommended: a device with at least 8 GB RAM
- VRAM: at least 3 GB with NVIDIA (weights × 1.35 + 0.5 GB, rounded up)
- Disk: about 4 GB for download and cache

## Licences

- Code licence: MIT
- Model licence: cc-by-nc-4.0
- Licence link: https://creativecommons.org/licenses/by-nc/4.0/
- Commercial use: no

## Verification

- format: passed – Safetensors container – not a pickle format (evidence: https://huggingface.co/SWivid/F5-TTS/blob/84e5a410d9cead4de2f847e7c9369a6440bdfaca/F5TTS_Base/model_1200000.safetensors)
- hf_security_scan: passed – Hugging Face security scan completed – no issues found (evidence: https://huggingface.co/SWivid/F5-TTS/blob/84e5a410d9cead4de2f847e7c9369a6440bdfaca/F5TTS_Base/model_1200000.safetensors)
- dreamrun_scan: passed – Own scan: Safetensors file, no pickle payload (evidence: dreamrun-scan v1 · magic=safetensors · pickle=false · 2026-12-04)
- gguf_metadata: unavailable – Not a GGUF file – no embedded chat template to inspect
- checksum: passed – SHA256 of F5TTS_Base/model_1200000.safetensors from the LFS metadata (evidence: 4180310f91d592cee4bc14998cd37c781f779cf105e8ca8744d9bd48ca7046ae)
- license: passed – cc-by-nc-4.0 – licence of the uploaded model (evidence: https://creativecommons.org/licenses/by-nc/4.0/)
- revision_pinned: passed – Revision 84e5a410d9ce pinned (evidence: https://huggingface.co/SWivid/F5-TTS/commit/84e5a410d9cead4de2f847e7c9369a6440bdfaca)

Dreamrun hosts no weights: the script downloads them straight from Hugging Face.
