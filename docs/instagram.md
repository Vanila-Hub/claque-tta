# Conectar Clipper con Instagram

Clipper publica el Reel a su hora, después de que lo apruebes. Tiene que estar abierto: Instagram no deja programarlo.

Antes: tu Instagram tiene que ser **profesional** (empresa o creador) y estar **enlazado a una página de Facebook** tuya.

1. Entra en <https://developers.facebook.com/apps/> y crea una app de tipo empresa, con Instagram y el inicio de sesión de Facebook para empresas.
2. En *Configuración de la app → Básica* copia el identificador y la clave secreta.
3. Abre el [Explorador de la API Graph](https://developers.facebook.com/tools/explorer/), elige tu app y genera un pase con `instagram_basic`, `instagram_content_publish`, `pages_show_list`, `pages_read_engagement` y `business_management`. Marca tu página y tu Instagram.
4. En Clipper, Automático, pulsa **Conectar** en Instagram y pega los tres datos. El pase dura poco: úsalo enseguida. Clipper lo cambia por uno duradero y lo guarda cifrado. No pegues esos datos en ningún chat.

Los vídeos marcados como «solo yo» u «oculto» no se mandan a Instagram.
