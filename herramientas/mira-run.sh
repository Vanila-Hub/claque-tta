# Espera a que acabe una publicacion y dice como ha ido. Uso: bash herramientas/mira-run.sh <numero de ejecucion>. Mira la pagina publica: la API sin cuenta solo deja 60 por hora
mkdir -p prueba/sal
U=https://github.com/Vanila-Hub/claque-tta/actions/runs/$1
for i in $(seq 55); do curl -s "$U" | sed 's/<[^>]*>/\n/g' | tr -s ' \n' > prueba/sal/run.txt; grep -qE '^ ?(Success|Failure|Cancelled|Startup failure) ?$' prueba/sal/run.txt && break; sleep 60; done
grep -m1 -E '^ ?(Success|Failure|Cancelled|Startup failure) ?$' prueba/sal/run.txt; grep -n -A100 'Annotations' prueba/sal/run.txt | grep -vE 'featureFlags|^\S*\s*$' | cut -c1-700 | head -70
