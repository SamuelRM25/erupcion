#!/bin/bash
# Doble clic para iniciar ERUPCIÓN con control desde el teléfono (funciona sin internet)
cd "$(dirname "$0")"
for p in /usr/local/bin /opt/homebrew/bin "$HOME/.homebrew/bin" "$HOME/.nvm/versions/node/"*/bin; do
  [ -x "$p/node" ] && export PATH="$p:$PATH"
done
if ! command -v node >/dev/null 2>&1; then
  echo ""
  echo "  Falta Node.js. Instálalo una sola vez con:  brew install node"
  echo "  o descárgalo de https://nodejs.org"
  echo ""
  read -p "  Presiona Enter para cerrar..."
  exit 1
fi
(sleep 1.5; open "http://localhost:8080") &
node server.js
