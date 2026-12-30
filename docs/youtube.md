# Dar a Clipper acceso a YouTube

Se hace una vez. Google da un archivo que identifica a Clipper; con él, cada persona conecta su canal desde el botón **Conectar**. El archivo no se sube al repositorio ni se pega en ningún chat.

1. Entra en [Google Cloud](https://console.cloud.google.com/projectcreate) y crea un proyecto llamado `Clipper`.
2. Activa la [YouTube Data API v3](https://console.cloud.google.com/apis/library/youtube.googleapis.com) en ese proyecto.
3. En [Google Auth Platform](https://console.cloud.google.com/auth/overview) rellena el nombre de la app y tu correo, y elige público **Externo**.
4. En **Público**, añade tu cuenta de Google como usuario de prueba.
5. En **Clientes**, crea uno de tipo **App de escritorio** y descarga su archivo JSON.
6. En Clipper: **Publicar › Conectar con YouTube › Elegir archivo**. Elige ese JSON; se abre Google y entras con tu cuenta.

Clipper enseña estos mismos pasos al pulsar **Conectar con YouTube**. Sube cualquier vídeo; YouTube trata como Short los verticales o cuadrados de hasta 3 minutos.

Mientras la app de Google esté en modo de prueba, solo entran los usuarios que añadas (100 como mucho) y hay que volver a conectar cada 7 días. Para abrirla a todo el mundo hay que pulsar **Publicar aplicación** y pasar la verificación de Google.

## Para que vaya dentro del instalador
En GitHub, en *Settings › Secrets and variables › Actions*, crea `CLIPPER_GOOGLE_ID` y `CLIPPER_GOOGLE_CLAVE` con el `client_id` y el `client_secret` del archivo. El instalador los lleva dentro y nadie tiene que elegir ningún archivo.

## Límites
YouTube deja 100 subidas al día entre todas las personas que usen el mismo acceso. Se pueden pedir más con una revisión de Google.
