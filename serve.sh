#!/usr/bin/env bash
# Avvia il server locale. Il sito legge i JSON via fetch, quindi non funziona
# aprendo i file con doppio clic (file://): serve un server HTTP.
PORT="${1:-8080}"
echo "→ Vetrina    http://localhost:$PORT/site/"
echo "→ Gestionale http://localhost:$PORT/ops/"
echo "→ Media kit  http://localhost:$PORT/mediakit/out/"
echo
python3 -m http.server "$PORT"
