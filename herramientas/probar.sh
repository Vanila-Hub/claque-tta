#!/bin/bash
# Arranca la app en una pantalla virtual y ejecuta la prueba indicada
D=${D:-/tmp/cq}; mkdir -p $D; rm -f $D/puente.json
CLIPPER_PRUEBA=$D xvfb-run -a -s "-screen 0 1440x900x24" npx electron . --no-sandbox $GL --remote-debugging-port=${PUERTO:-9333} > $D/log 2>&1 &
P=$!; for i in $(seq 60); do [ -f $D/puente.json ] && break; sleep .5; done; sleep 2
D=$D timeout ${2:-280} node $1; pkill -P $P; pkill -f "remote-debugging-port=${PUERTO:-9333}"
grep -iE "error|uncaught" $D/log | grep -viE "dbus|gpu|vaapi|raster|StagingBuffer|SharedImage|sysctl" | head
