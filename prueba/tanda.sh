#!/bin/bash
# Pasa varias pruebas de dos en dos y dice cual falla. Uso: bash prueba/tanda.sh vivo auto estilos ...   (salidas en prueba/sal/tanda)
mkdir -p prueba/sal/tanda
una() { timeout "${TOPE:-290}" node "prueba/$1.mjs" > "prueba/sal/tanda/$1.txt" 2>&1 && echo "bien  $1" || { echo "MAL   $1"; tail -6 "prueba/sal/tanda/$1.txt" | cut -c1-400; }; }
export -f una; printf '%s\n' "$@" | xargs -P 2 -I{} bash -c 'una {}'
