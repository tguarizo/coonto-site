#!/usr/bin/env bash
# Copia o player gerado no coonto-builder (player/dist) para public/ler.
# Uso: scripts/sync-player.sh /caminho/para/coonto-builder
set -euo pipefail
SRC="${1:?informe o caminho do coonto-builder}/player/dist"
DEST="$(dirname "$0")/../public/ler"
rm -rf "$DEST" && mkdir -p "$DEST"
cp -a "$SRC/." "$DEST/" && rm -f "$DEST/builder.html"
# no site o link do Builder (ferramenta da equipe) sai do rodapé do player
python3 - "$DEST/index.html" <<'PY'
import re,sys
p=sys.argv[1];s=open(p,encoding='utf-8').read()
s=re.sub(r'<a href="builder.html"[^>]*>Abrir o Builder</a> · revisão e ajustes do player \(para a equipe\)','',s)
open(p,'w',encoding='utf-8').write(s)
PY
echo "player copiado para public/ler"
