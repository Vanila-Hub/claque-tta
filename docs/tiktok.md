# Conectar Clipper con TikTok

Clipper deja cada vídeo aprobado como **borrador** en tu TikTok, a su hora. Lo publicas tú desde el móvil, pegando el texto.

1. Entra en <https://developers.tiktok.com/apps/> con tu cuenta y crea una app.
2. Dentro de la app crea un **Sandbox** y añade tu cuenta de TikTok como usuario de prueba.
3. Añade los productos **Login Kit** y **Content Posting API**.
4. En Login Kit elige la plataforma **Desktop** y pon como dirección de vuelta `http://127.0.0.1:*/callback/` (con la barra final).
5. Comprueba que está el permiso `video.upload`.
6. En Clipper, Automático, pulsa **Conectar** en TikTok y copia el *Client key* y el *Client secret*. Se guardan cifrados en tu ordenador. No los pegues en ningún chat.

Límites de TikTok: como mucho 5 borradores sin publicar en 24 horas. Clipper tiene que estar abierto a la hora del vídeo.
