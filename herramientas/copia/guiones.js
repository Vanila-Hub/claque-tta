// Lo que se dice en cada copia de estudio, con palabras nuestras. [segundo en que entra, segundo tope, frase]
// Marcas de color: *nombre*  _accion_  !peligro!  ~raro~   (en capsula y pc, *palabra* es la que lleva el marco azul)
export const PELEA = [
  [0, 3.45, '*Kiri* _saltó_ justo detrás de *Bruno* y se llevó una sorpresa:'],
  [3.5, 5.45, 'ya tenía una !espada! apuntándole.'],
  [5.5, 6.95, 'Y eso no es lo mejor.'],
  [7, 10.4, 'Su hermano *Roco* venía !cargado! de _rayos_ en ese mismo segundo.'],
  [10.5, 13.9, 'Porque *Roco* ya había entendido cómo _saltaba_ *Kiri*.'],
  [14, 15.4, 'Antes del primer !golpe!,'],
  [15.5, 18.4, '*Kiri* lanzó un puñado de _cuchillos_ por todo el campo.'],
  [18.5, 19.95, 'Puede _saltar_ a cualquiera.'],
  [20, 23.4, 'Pero *Roco* miraba los _cuchillos_, no a *Kiri*, y vio el truco:'],
  [23.5, 26.9, 'si sabes dónde va a salir, !golpeas! antes de que llegue.'],
  [27, 30.9, 'Así que cargó, vigilando las _marcas_ una por una.'],
  [31, 34.3, 'Pero *Kiri* ya estaba detrás, con el !filo! en alto.'],
  [34.5, 37.4, 'Y una ~raíz~ ~gigante~ salió del suelo y le cortó el paso.'],
  [37.5, 41.9, 'Fue solo un roce. Pero en ese roce, *Kiri* dejó su _marca_.'],
  [42, 45.4, '*Roco* contó los _cuchillos_. Esa ~marca~ no la contó.'],
  [45.5, 47.9, 'Porque se movía, y estaba junto a *Bruno*.'],
  [48, 49.9, '*Kiri* preparó el último _salto_.'],
  [50, 53.4, '*Roco* cargó otra vez, directo al _cuchillo_, y !golpeó! el aire.'],
  [53.5, 56.9, '*Kiri* ya estaba detrás de *Bruno*, con el !filo! listo.'],
  [57, 59.9, 'Pero la !espada! de *Bruno* también lo esperaba.'],
  [60, 62.9, 'Nadie había ganado, y los tres lo sabían.'],
  [63, 66.2, '¿Y tú? ¿Quién crees que fue más _rápido_?']
]
export const CAPSULA = [
  [.05, 2, 'La máquina solo *pincha* la cápsula por arriba.'],
  [2.1, 3.5, 'Por debajo no hay *aguja*.'],
  [3.6, 9.3, 'El agua *hirviendo* entra a presión, moja el café, lo aprieta contra el fondo y se queda *encerrada*.'],
  [9.45, 13.1, 'Entonces la tapa de *aluminio* se aplasta contra una placa de *cuadraditos*.'],
  [13.2, 16.4, 'No cortan: el metal se *estira*… y *revienta*.'],
  [16.5, 20, '¿Y la *crema*? Es *gas* que el grano guarda desde el tueste.'],
  [20.05, 25.1, 'Viajaba *disuelto* en el agua, y al salir se vuelve miles de *burbujas*, como al abrir un refresco.'],
  [25.2, 30, 'Los cortes de arriba son de la *máquina*. Los de abajo, del *agua*.'],
  [30.1, 32.6, 'Todo esto está dibujado con *código*.'],
  [32.7, 36.8, '¿Quieres hacer los tuyos? Escribe *Clipper* y te cuento.']
]
export const PC = [
  [.05, 4.1, 'Montar un ordenador para *jugar* asusta, pero en realidad son *ocho* piezas.'],
  [4.2, 5.95, 'La clave es el *orden*.'],
  [6, 9.4, 'Se empieza *fuera* de la caja: apoya la *placa base* sobre su propio cartón.'],
  [9.5, 11.4, 'El *procesador* cae solo, *sin apretar*.'],
  [11.5, 15.7, 'Busca el *triángulo* dorado, ponlo junto a la *marca* y déjalo caer con *cuidado*.'],
  [15.9, 19.4, 'Luego, *pasta térmica*: una gota del tamaño de un *guisante*, en el *centro*.'],
  [19.5, 23, 'No la *extiendas*: se reparte sola al apretar el *disipador*.'],
  [23.3, 27.3, '¿Dos *memorias*? Casi siempre van en las ranuras *dos* y *cuatro*.'],
  [27.5, 30.9, 'Así trabajan *a la vez* y mueven el *doble* de datos.'],
  [31, 35.9, 'El *disco* entra *inclinado*, se baja y se fija con un *tornillo*.'],
  [36, 41.3, 'Ahora sí: la placa va a la *torre*, atornillada sobre los *separadores*, para que no toque el *metal*.'],
  [41.5, 45.3, 'La *fuente* va *abajo*, con el ventilador hacia la *rejilla*.'],
  [45.5, 50.9, 'De ella salen dos cables: el de *24* pines, para la *placa*, y el de *8*, para el *procesador*.'],
  [51, 53.9, 'Y al final, lo más *caro*: la *tarjeta gráfica*.'],
  [54, 56.4, 'Va en la *ranura* más *cercana* al procesador.'],
  [56.5, 62.9, 'El fallo de siempre es conectar el *monitor* a la placa. Va a la *gráfica*, o jugarás *sin ella*.'],
  [63, 67.9, 'Los ventiladores de *delante* meten aire; los de *detrás* y arriba sacan el *caliente*.'],
  [68, 71.9, '¿*Arranca*? Entra en la *BIOS* y activa el perfil de *memoria*,'],
  [72, 74.4, 'o la RAM irá más *lenta* de lo que has pagado.'],
  [74.5, 76.4, 'Solo falta instalar el *sistema*.'],
  [76.5, 82.8, 'Y si quieres hacer vídeos como este, dibujados con *código*, escribe *Clipper* y te cuento.']
]
/** Trocea una frase en palabras con su color y su segundo, repartido segun lo largas que son. */
export function palabras([de, , f], dura) {
  const P = f.replace(/([*_!~])([^*_!~]+)\1/g, (_, m, s) => s.split(' ').map(q => m + q + m).join(' ')).split(' ').map(x => { const m = /([*_!~])([^*_!~]+)\1/.exec(x); return { x: x.replace(/([*_!~])([^*_!~]+)\1/, '$2'), c: m?.[1] ?? '' } }), peso = p => p.x.length + 1.6 + (/[.,:…?]$/.test(p.x) ? 3 : 0), T = P.reduce((n, p) => n + peso(p), 0); let a = de
  for (const p of P) { p.t = a; a += peso(p) / T * dura; p.fin = a } return P
}
