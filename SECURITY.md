# Security policy

## Reporting a vulnerability

Please do not open a public issue for a security problem.

Report it privately through GitHub's security advisory form:
<https://github.com/dreamrun-org/dreamrun/security/advisories/new>

Include what you affected, the steps to reproduce it and, if possible, the stack or page involved.
You will get an acknowledgement, and we will keep you informed while the problem is fixed. Please give
us reasonable time to release a fix before disclosing the issue publicly.

## Scope

In scope:

- the website code in this repository (Next.js app, API routes, authentication and uploads),
- the generated start scripts, manifests and containers under `public/downloads/`,
- the verification script and the data it produces, if a check can be made to report a false
  `passed` result without evidence.

Out of scope:

- model weights and third-party source code hosted on Hugging Face or GitHub — report those to the
  respective project,
- vulnerabilities that require an already compromised machine or browser,
- missing security headers without a demonstrated impact.

## What Dreamrun does and does not do

Dreamrun hosts no model weights. Start scripts download weights directly from Hugging Face at a pinned
revision and verify the SHA256 checksum before the server starts. Manifests that point at pickle
formats are flagged as a risk; every stack carries the Hugging Face security scan and Dreamrun's own
scan with their evidence.

Accounts are optional. Passwords are stored as PBKDF2-SHA256 hashes with a per-account salt; sessions
use an HttpOnly, SameSite=Lax cookie. Uploads are visible to anyone with the link, so only public
material belongs there.
