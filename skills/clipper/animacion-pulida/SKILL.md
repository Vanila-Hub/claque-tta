---
name: animacion-pulida
description: Escenas dibujadas por codigo (graficos "html" con SVG y CSS), sin 3D, para que un video se vea pulido. Encargo que te haces a ti antes de animar, escena de ejemplo y repaso con nota.
---
# Animacion pulida por codigo

Para historias, explicaciones y datos, dibuja tu las escenas: un grafico "html" por frase, con un SVG a pantalla completa. Sin 3D salvo que la persona lo pida. "crear_video" vale para datos y listas; lo que se cuenta, se dibuja.

## 1. Antes de escribir codigo, hazte el encargo
"Mejora el video" no dice nada. Escribe para cada frase de la voz, con su segundo:
- **Que se ve:** el objeto o la accion que nombra la frase, no un icono ni un rotulo que la repita.
- **Que se mueve:** al menos una cosa importante, y cuando (en la palabra que la nombra).
- **Que luz:** hora del dia y de donde viene (luna, farol, amanecer). De ahi sale la paleta.
- **Como se entra:** un solo tipo de paso entre escenas en todo el video.
Una paleta de 3 o 4 colores y, como mucho, dos letras para todo el video.

## Que cada cosa sea lo que es
Si la voz dice un puente, se ve **ese** puente, no dos palos y una tabla.
1. Apunta cada cosa con nombre que salga en el guion: objetos, edificios, maquinas, lugares, animales, personas.
2. **Investigala antes de dibujarla:** busca como es (tu busqueda en internet; "buscar_material" para ver fotos) y escribe de 5 a 8 rasgos que la distinguen, con sus proporciones y la version exacta (que modelo, que año).
3. Dibuja en este orden: silueta, piezas grandes, los rasgos apuntados, y por ultimo la luz. Que ocupe buena parte de la pantalla y desde el angulo en que mejor se reconoce.
4. Prueba: "ver" el fotograma tapando los rotulos en tu cabeza. ¿Alguien diria su nombre? Si no, falta un rasgo.
Ejemplo, puente de Brooklyn: visto desde la pasarela; torre de piedra con **dos arcos apuntados**; cuatro cables gruesos; pendolas verticales **y** tirantes en diagonal que forman una telarana; tablas de madera; rio y ciudad detras.
Personajes con dueño (de comic, pelicula o videojuego, como un villano de superheroes): no los copies. Dibuja uno propio que cumpla el mismo papel y nombralo en el texto, o usa una imagen que te de la persona, y avisale.

## 2. Lo que separa un dibujo plano de uno pulido
1. **Capas:** cielo en degradado, fondo lejano, medio, protagonista y algo delante pegado a la camara. El primer termino se mueve 1,5 veces mas que el fondo.
2. **Camara viva:** acercamiento lento de toda la escena (100 % a 104-116 %). Nada quieto mas de medio segundo.
3. **Luz:** resplandores con degradado radial que tiemblan un poco, filo de luz en las siluetas (la misma forma detras, del color de la luz y corrida 6 px), vineta y grano suave.
4. **Siluetas con intencion:** gente de perfil con ropa y gorro que se reconozcan. Mejor una silueta buena que un muneco con cara.
5. **Ambiente:** 50-100 copos, motas o chispas con retrasos distintos.
6. **Curvas:** nunca lineal para entrar. Entra frenando `cubic-bezier(.2,1,.3,1)`, rebote `cubic-bezier(.2,1.5,.4,1)`, caer o sellar `cubic-bezier(.6,0,1,1)`. Entradas de 0,2 a 0,6 s; varios elementos, uno cada 0,1 s.
7. **Peso:** anticipa antes de un golpe y asienta despues (se pasa, vuelve y para), con polvo o destello en el impacto.
8. **Cifras y titulos:** grandes (90-260 px), peso 800-900, entrando letra a letra. Nada importante en el 15 % de arriba ni bajo los subtitulos (y 0.775).

## 3. Reglas tecnicas en Clipper
- Sin `<script>`: solo CSS `@keyframes`. Duracion de la escena: `var(--dur)`.
- `viewBox="0 0 1080 1920"` con `preserveAspectRatio="xMidYMid slice"`.
- Deja margen: el cielo y el suelo sobresalen 200 px para que la camara no descubra bordes.
- Para escalar o girar una pieza SVG en su centro: `transform-box:fill-box;transform-origin:center`. La posicion va en un `<g transform>` y la animacion en otro `<g>` dentro.
- El grano, oscuro y flojo (alfa desde el ruido). Uno blanco deja un velo que apaga los colores.
- Azar con semilla fija: cada fotograma tiene que salir igual.

## 4. Escena de ejemplo (noche, farol, silueta)
html:
```html
<svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060a1c"/><stop offset=".6" stop-color="#27356a"/><stop offset="1" stop-color="#b9745c"/></linearGradient>
<radialGradient id="luz"><stop offset="0" stop-color="#ffab45" stop-opacity=".85"/><stop offset=".35" stop-color="#ffab45" stop-opacity=".3"/><stop offset="1" stop-color="#ffab45" stop-opacity="0"/></radialGradient>
<radialGradient id="vineta" cx=".5" cy=".46" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient>
<filter id="grano"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .2 0 0 0 -.08"/></filter>
</defs>
<g class="cam">
<rect x="-200" y="-200" width="1480" height="1500" fill="url(#cielo)"/>
<g class="lejos"><path d="M-200 1150 Q200 1080 540 1140 T1300 1120 V2100 H-200Z" fill="#232a4a"/></g>
<path d="M-200 1350 Q300 1310 700 1360 T1300 1340 V2100 H-200Z" fill="#69749c"/>
<circle class="llama" cx="640" cy="1360" r="240" fill="url(#luz)"/>
<rect x="622" y="1340" width="36" height="52" rx="8" fill="#ffd27a"/>
<g transform="translate(360 1480) scale(1.6)">
<path transform="translate(6 -3)" d="M-44 -286 Q-10 -312 34 -288 L62 -104 Q0 -86 -66 -104Z M-27 -326 a31 34 0 1 0 62 0 a31 34 0 1 0 -62 0" fill="#ffb76a"/>
<path d="M-44 -286 Q-10 -312 34 -288 L62 -104 Q0 -86 -66 -104Z M-27 -326 a31 34 0 1 0 62 0 a31 34 0 1 0 -62 0 M-46 -108 h38 v108 h-38Z M4 -108 h38 v108 h-38Z" fill="#0b0e18"/>
</g>
<g class="cerca"><path d="M-200 1760 Q300 1710 640 1770 T1300 1740 V2100 H-200Z" fill="#0e1120"/></g>
</g>
<circle class="copo" cx="200" cy="-20" r="5" fill="#fff" style="animation-delay:-2s"/>
<circle class="copo" cx="760" cy="-20" r="3" fill="#fff" style="animation-delay:-6s"/>
<rect width="1080" height="1920" fill="url(#vineta)"/>
<rect width="1080" height="1920" filter="url(#grano)"/>
</svg>
```
css:
```css
svg{width:100%;height:100%;display:block}
.cam{transform-origin:540px 1000px;animation:cam var(--dur) cubic-bezier(.35,.1,.45,1) both}
@keyframes cam{to{transform:scale(1.12)}}
.lejos{animation:lejos var(--dur) linear both}@keyframes lejos{from{transform:translateX(14px)}to{transform:translateX(-14px)}}
.cerca{animation:cerca var(--dur) linear both}@keyframes cerca{from{transform:translateX(-34px)}to{transform:translateX(34px)}}
.llama{animation:fuego 1.7s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes fuego{30%{opacity:.8;transform:scale(.95)}60%{transform:scale(1.05)}}
.copo{animation:cae 8s linear infinite}@keyframes cae{to{transform:translate(90px,1980px)}}
```
El ejemplo trae dos copos: pon 50-100. Es un punto de partida, no el dibujo de tu video.

## 5. Repaso
1. "ver" un fotograma de cada escena, y a mitad de cada gesto.
2. Di que se mueve en cada segundo; arregla los segundos en los que nada lo hace.
3. Nota de 0 a 10 a capas, movimiento, luz, lectura y si se entiende sin sonido. Arregla lo mas bajo, una cosa por vuelta y sin tocar lo demas. Tres cambios como mucho por vuelta; si queda peor, "deshacer".
   Si piden "mas realista", añade **una sola tecnica por vuelta** (luz, sombra, textura, reflejo, particulas, color), enseña antes y despues desde el mismo encuadre y espera el visto bueno.
4. Comprueba: textos cortados, subtitulos encima de lo importante, cifras exactas y con fuente.
