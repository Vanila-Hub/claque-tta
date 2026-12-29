# Pinta una copia en trozos a la vez y los une. Uso: bash herramientas/copia/entero.sh <nombre> <segundos> [trozos]
n=$1; d=$2; k=${3:-4}; o=prueba/sal/$n; FF=../Clipper/resources/ff/ffmpeg.exe; : > $o-trozos.txt; P=()
for i in $(seq 0 $((k-1))); do a=$(awk "BEGIN{print int($d*30*$i/$k)/30}"); b=$(awk "BEGIN{print int($d*30*($i+1)/$k)/30}"); echo "file '$n-t$i.mp4'" >> $o-trozos.txt; DESDE=$a HASTA=$b npx electron herramientas/copia/pinta.mjs herramientas/copia/$n.js $o-t$i.mp4 & P+=($!); done
wait "${P[@]}"; $FF -y -v error -f concat -safe 0 -i $o-trozos.txt -c copy $o-mudo.mp4 && rm $o-t[0-9].mp4 $o-trozos.txt && echo "unido $o-mudo.mp4"
