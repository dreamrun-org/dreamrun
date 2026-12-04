# Ende-zu-Ende-Test: `chat-smollm2-360m`

Durchgeführt am 3. Dezember 2026 auf einem Apple-Silicon-Mac (macOS, arm64).

## Umgebung

- Stack: `chat-smollm2-360m` (kleinster Eintrag im Katalog)
- Modell: `SmolLM2-360M-Instruct-Q4_K_M.gguf`, 270.590.880 Bytes
- Erwartete SHA256: `2fa3f013dcdd7b99f9b237717fa0b12d75bbb89984cc1274be1471a465bac9c2`
- Laufzeit: llama.cpp `b12969`, natives arm64-Binary mit Metal
- Docker war auf dem Testrechner nicht installiert; das Skript hat deshalb korrekt auf den nativen llama.cpp-Pfad umgeschaltet.

## Durchlauf 1: vollständiger Start

```bash
cd public/downloads/chat-smollm2-360m
PATH=/tmp/dreamrun-tools/llama/llama-b12969:$PATH \
  DREAM_CACHE=/tmp/dream-e2e-cache ./start.sh
```

Auszug der Ausgabe:

```text
Already downloaded: SmolLM2-360M-Instruct-Q4_K_M.gguf / Bereits geladen: ...
Checking SHA256 ... / Prüfe SHA256 ...
SHA256 OK.
Starting llama.cpp natively with Metal ... / Starte llama.cpp nativ mit Metal ...
Waiting for the health check ... / Warte auf den Health-Check ...
0.00.323.568 I srv  server_on_li: listening on http://127.0.0.1:8080
Ready. Open / Bereit. Öffne: http://127.0.0.1:8080
```

Prüfungen:

```text
GET /health                     -> 200 {"status":"ok"}
POST /v1/chat/completions       -> 200, content: "OK"
```

Der Server wurde mit `Ctrl+C` beendet (Exitcode 130), Port 8080 war danach frei.

## Durchlauf 2: fortgesetzter Download

Eine 1 MiB große Teildatei wurde als
`/tmp/dream-resume-cache/SmolLM2-360M-Instruct-Q4_K_M.gguf.part` angelegt. Das Skript hat
`curl -C -` auf diese Datei angewendet, den Rest geladen und die Teildatei anschließend ersetzt.

```text
Downloading SmolLM2-360M-Instruct-Q4_K_M.gguf (about 0.25 GB) ... / Lade ...
Checking SHA256 ... / Prüfe SHA256 ...
SHA256 OK.
Starting llama.cpp natively with Metal ... / Starte llama.cpp nativ mit Metal ...
Waiting for the health check ... / Warte auf den Health-Check ...
Ready. Open / Bereit. Öffne: http://127.0.0.1:8080
```

- Ergebnisdatei: 270.590.880 Bytes
- SHA256 nach dem Fortsetzen: `2fa3f013…bac9c2` (stimmt mit dem Manifest überein)
- `GET /health` -> 200
- Chat-Anfrage -> 200, Antwort `"OK"`
- `Ctrl+C` -> Exitcode 130, Port danach frei

## Dabei gefundener und behobener Fehler

Die Umgebung des Testrechners setzt `PORT=0`. Die Skripte hatten diese Variable übernommen, wodurch
llama.cpp einen zufälligen Port wählte und der Health-Check fehlschlug. Die Generatoren verwenden
jetzt ausschließlich `DREAM_PORT` (Default `8080`) und ignorieren ein fremdes `PORT` bewusst. Nach
dem Neugenerieren der Bundles liefen beide Durchläufe erfolgreich.
