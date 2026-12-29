// Que un guion cuente una historia y no sean frases sueltas. Lo que se puede medir lo mide la app: sin aprobar, no se graba la voz.
// Hay dos formas de dar hilo: decir la causa ("pero", "por eso") o repetir la misma cosa de una frase a otra. Vale cualquiera de las dos.
// Los tres fallos de los videos de verdad (diciembre de 2026): frases bonitas sin historia, telegramas sin hilo, y un gancho que nunca se contesta.
const llano = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const VACIAS = new Set('para pero porque como cuando donde desde hasta entre sobre esto esta este estos estas esos esas aquel todo toda todos todas cada algo alguien nada nadie mucho mucha muchos poco solo tambien ademas luego entonces ahora antes despues siempre nunca mismo misma otro otra otros otras puede pueden hace hacer hacen tiene tienen tener estar estaba estaban sido eran fueron habia haber unos unas tanto tanta menos muy mas aun asi aqui alli bien with that this from they have what when where your there their would could into just than then them were been more some about because which while mil cien ciento veinte treinta cuarenta cincuenta sesenta setenta ochenta noventa novecientos ochocientos'.split(' '))
const raices = s => new Set((llano(s).match(/[a-z0-9]{4,}/g) ?? []).filter(p => !VACIAS.has(p)).map(p => p.slice(0, 5))), comunes = (a, b) => [...a].filter(x => b.has(x)).length
const frases = s => String(s ?? '').split(/(?<=[.!?…])\s+/).map(x => x.trim()).filter(x => /[\p{L}\d]/u.test(x)), cuenta = s => (String(s).match(/[\p{L}\d]+/gu) ?? []).length
const NEXO = /\b(pero|por eso|asi que|porque|hasta que|solo que|entonces|aunque|sin embargo|en cambio|por culpa|de repente|resulta que|para que|si no|cuando|mientras|tanto que|tan [a-z]+ que|and so|but|so|because|until|which is why|that's why|instead|even though|when)\b/
const GIRO = /\b(pero|por eso|asi que|porque|hasta que|solo que|aunque|sin embargo|en cambio|por culpa|de repente|resulta que|tanto que|tan [a-z]+ que|but|so|because|until|that's why|which is why|instead|even though)\b/
const ETIQUETA = /^\s*(introducci[oó]n|cierre|gancho|enganche|bloque ?\d*|datos?( [\p{L}]+){0,3}|conclusi[oó]n|escena ?\d*|informaci[oó]n( [\p{L}]+)?|final|llamada|hook|intro|outro|scene ?\d*|call to action|cta)\s*:/iu
const ARRANQUE = /^[¿¡"\s]*(hola|hoy (te|vamos|os|voy)|bienvenid|en este video|sabias que|alguna vez|te has preguntado|imagina|vamos a|te (voy a|explico|cuento)|descubre|did you know|today (we|i)|have you ever|welcome|in this video|imagine|let's)/
const DESPEDIDA = /gracias por ver|suscribete|sigueme|siguenos|dale (a )?(me gusta|like)|no olvides|nos vemos|comparte este|comenta abajo|hasta la proxima|thanks for watching|subscribe|follow (me|for)|don't forget to/
const POSTER = /verdadero poder|fuerza (que viene del|de tu)? ?interior|viene del interior|nunca te rindas|todo es posible|cambiar(a|an)? tu vida|el resto es historia|nada volveria a ser|cree en ti|nadie cree en ti|decides levantarte|el poder de|true power|never give up|anything is possible|the rest is history|believe in yourself/
const LISTA = /^[¿¡"\s]*(ademas|tambien|otro dato|otra cosa|otra curiosidad|por otro lado|por ultimo|en segundo lugar|also|another|moreover|in addition|finally)\b/
/** Que le falta a una primera frase para parar a alguien. Vacio: vale. */
export function gancho(s, respuesta = '') {
  const f = frases(s)[0] ?? '', l = llano(f), n = cuenta(f), R = []
  if (ETIQUETA.test(f)) return ['lleva el nombre de la parte ("Introduccion:"): la voz lo leeria']
  if (ARRANQUE.test(l)) R.push('empieza como miles de videos: entra directo en lo que pasa'); if (n > 18) R.push(`es largo (${n} palabras): 18 como mucho`); if (n < 4) R.push('es tan corto que no se sabe de que va')
  const nombre = /\p{Ll}[^.!?]*\s\p{Lu}/u.test(f), numero = /\d/.test(f) || /\b(dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|quince|veinte|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa|cien|cientos|mil|millon|millones|mitad|two|three|four|five|six|seven|eight|nine|ten|hundred|thousand|million|half)\b/.test(l), tuyo = /\b(tu|tus|te|ti|contigo|you|your)\b/.test(l), hecho = /\b(este|esta|estos|estas|this|these)\b|\b[a-z]{3,}(aron|ieron)\b/.test(l) || /\p{L}ó(?!\p{L})/u.test(f.normalize('NFC')) || /\b(hay|existe|nacieron|murio|hizo|fue|was|were|died|killed|broke|lost)\b/.test(l)
  if (!nombre && !numero && !tuyo && !hecho) R.push('es una idea general: no hay nadie ni pasa nada. Pon a quien, que hizo o cuanto')
  if (POSTER.test(l)) R.push('es una frase de poster, no algo que pasa'); if (respuesta) { const a = raices(respuesta), k = comunes(a, raices(f)); if (a.size > 2 && k / a.size >= .7) R.push('ya cuenta la respuesta: deja la duda') } return R
}
/** Lo que impide que se entienda o que alguien se quede. `fallos` paran la grabacion; `avisos`, no. */
export function examina(voces, { idea = null, ganchos = null, abre = null } = {}) {
  const V = (voces ?? []).map(v => String(v ?? '').trim()).filter(Boolean), N = V.length, F = [], A = []; if (N < 4) return { fallos: [], avisos: [] }
  const L = V.map(llano), R = V.map(raices), S = V.flatMap(frases), todo = L.join(' '), que = n => n.map(i => i + 1).join(', '), donde = r => L.flatMap((l, i) => r.test(l) ? [i] : [])
  const et = V.flatMap((v, i) => ETIQUETA.test(v) ? [i] : []); if (et.length) F.push(`Escenas ${que(et)}: la voz dice el nombre de la parte ("${ETIQUETA.exec(V[et[0]])[0].trim()}"). Quitalo: es una nota tuya`)
  const g = gancho(V[0], idea?.respuesta).filter(x => !et.length || !/nombre de la parte/.test(x)); if (g.length) F.push(`Gancho: ${g.join('; ')}`)
  const cort = S.filter(s => /^(\.\.\.|…)|(\.\.\.|…)$/.test(s)).length; if (cort >= 2) F.push(`Hay ${cort} frases cortadas con puntos suspensivos. Cada escena es una frase acabada, con su verbo`)
  const tele = S.filter(s => cuenta(s) <= 4 && !/[?!]$/.test(s)); if (S.length > 5 && tele.length / S.length > .28) F.push(`Suena a telegrama: ${tele.length} de ${S.length} frases tienen 4 palabras o menos ("${tele.slice(0, 2).join('" "')}"). Unelas con lo de antes: "porque", "asi que", "y por eso"`)
  const suelta = L.flatMap((l, i) => i && !NEXO.test(l.split(/\s+/).slice(0, 9).join(' ')) && !comunes(R[i], new Set([...R[i - 1], ...(R[i - 2] ?? [])])) && !/^[¿¡"\s]*(y |alli|ahi|eso|esa|ese|aquel|desde entonces|al (dia|ano)|lo mismo|es |son |era |and |there|it |that |he |she |they )/.test(l) ? [i] : []); if (suelta.length > Math.max(1, (N - 1) * .34)) F.push(`No hay hilo: las escenas ${que(suelta)} no tienen que ver con la anterior. Quien escucha se pierde. Que cada una conteste la duda que deja la de antes, y nombra otra vez la cosa de la que hablas`)
  const gi = donde(GIRO).length, pide = Math.max(2, Math.ceil(N * .25)); const atadas = L.filter((l, i) => i && comunes(R[i], new Set(R.slice(0, i).flatMap(x => [...x])))).length; if (gi < pide && atadas < (N - 1) * .6) F.push(`Es una lista de hechos: solo ${gi} escenas llevan "pero", "asi que", "porque" o "por eso", y hacen falta ${pide}. Cuenta que provoca cada cosa, o encadena repitiendo la misma cosa de una frase a otra`)
  const li = donde(LISTA); if (li.length > 1) F.push(`Escenas ${que(li)}: "ademas", "tambien"... es sumar datos. Quita los que no hagan falta para la respuesta`)
  if (DESPEDIDA.test(L.slice(-2).join(' '))) F.push('El final es una despedida o pide seguir: la gente se va ahi. Acaba con la frase que cierra el gancho'); const po = donde(POSTER); if (po.length) F.push(`Escenas ${que(po)}: frases de poster ("${POSTER.exec(L[po[0]])[0]}"). Cuenta que hace alguien y que le pasa`)
  if (!idea?.pregunta || !idea?.respuesta) F.push('Falta la "idea": {"pregunta": lo que quien mira quiere saber tras el gancho, "respuesta": lo que descubre, en una frase}. Sin eso no hay nada que contar')
  else { const r = raices(idea.respuesta), mitad = raices(V.slice(Math.floor(N * .4)).join(' ')); if (r.size > 1 && comunes(r, mitad) / r.size < .34) F.push(`La respuesta ("${String(idea.respuesta).slice(0, 90)}") no se llega a decir en la segunda mitad. Dila con esas palabras`) }
  const fin = raices(V.slice(-2).join(' ')), ini = raices(V[0] + ' ' + (idea?.pregunta ?? '')); if (!comunes(ini, fin)) F.push('El final no vuelve al gancho: nombra en la ultima escena la cosa o la persona de la primera, ahora que ya se entiende')
  if (ganchos && ganchos.length < 5) F.push(`Has probado ${ganchos.length} ganchos: escribe 5 distintos en "ganchos" y quedate con el mejor`); if (abre && abre.slice(0, -1).filter(x => String(x ?? '').trim()).length < (N - 1) * .7) F.push('Falta "abre" en las escenas: la pregunta que se hace quien la acaba de oir. La siguiente escena la contesta')
  const w = cuenta(V.join(' ')); if (w / N < 7) A.push('Las frases son muy cortas para contar algo: de 8 a 20 palabras por escena'); V.forEach((v, i) => { if (cuenta(v) > 28) A.push(`Escena ${i + 1}: ${cuenta(v)} palabras, partela en dos`) }); if (!/\b(tu|tus|te|ti|you|your)\b/.test(todo) && !/\b[a-z]{3,}(as|es) (que|un|una|la|el|lo)\b/.test(L.slice(-2).join(' '))) A.push('Nunca le hablas a quien mira: di que tiene que ver con el (su casa, su cuerpo, su dinero)')
  const nom = new Set(S.flatMap(s => [...s.matchAll(/(?<=[\p{Ll}\d,]\s)\p{Lu}\p{Ll}{2,}/gu)].map(m => m[0]))); if (nom.size > 5) A.push(`${nom.size} nombres propios (${[...nom].slice(0, 6).join(', ')}): quedate con dos o tres`)
  return { fallos: F, avisos: A }
}
/** El guion seguido, con la duda que abre cada escena: leido asi se ve donde se rompe. */
export const hilo = E => E.map((e, i) => `${i + 1}. ${e.voz}${e.abre ? `  -> ${e.abre}` : ''}`).join('\n')
export const MOLDES = `MOLDES. Elige UNO segun lo que cuentes, y siguelo en orden:
A. EL ACCIDENTE QUE DEJO UNA NORMA (historia, curiosidades, deporte): resultado raro que aun existe > donde y que tenian que hacer > lo que se torcio > el apano que se les ocurrio > por que funciono > por eso hoy lo ves tu.
B. LO DE TODOS LOS DIAS QUE NADIE EXPLICA (cuerpo, objetos, ciencia): algo que te pasa y no cuadra > lo que todos creen > por que eso no puede ser > lo que ocurre de verdad, paso a paso > una comparacion de casa > lo que cambia para ti.
C. QUE PASARIA SI: la cosa desaparece o se multiplica > primer segundo > primera hora > lo que nadie habia pensado > el limite > por eso no ocurre, o ya ocurrio una vez.
D. EL DUELO (dos cosas, dos personas): los dos, con lo que se juegan > parece que gana uno > el detalle que lo cambia > se da la vuelta > quien gana y por que.
E. ALGUIEN QUIERE ALGO (cuento, anime, accion, emocion): quien es, que quiere y que se lo impide, todo en la primera frase > lo intenta y sale mal > por que sale mal > cambia una cosa concreta > vuelve a intentarlo > que gana y que le cuesta. Siempre con nombre, un sitio y un objetivo que se ve. Nada de frases sobre la fuerza o el valor: se ensena lo que hace.
F. EL ERROR QUE COMETES (trucos, consejos): lo que haces mal, tal cual > lo que te cuesta > por que pasa > que hacer en su lugar > como notar que funciona.
G. LO QUE NO DICEN (noticias): lo que ha pasado, en una frase > la version oficial se calla una cosa > que es esa cosa, con una comparacion > que se podria hacer con ella > la prueba de que es grave > lo que si dicen > lo que siguen sin decir. Solo con hechos comprobados.`
export const RITMO = `RITMO. Medido en videos que funcionan: la imagen cambia cada segundo y medio, pero no la historia.
- UNA sola cosa manda en todo el video (el puente, la receta, el cerebro). Sale en el gancho, se entiende en medio y vuelve en la ultima frase.
- Encadena: lo ultimo de una frase es lo primero de la siguiente. "La hoja es el plano. El plano no sirve sin la mezcla." Llama siempre igual a la misma cosa.
- Frase larga, frase corta. Tras una de 15 palabras, una de 5 que pega. Nunca dos cortas seguidas que no tengan que ver.
- Unas dos palabras y media por segundo: en 40 s caben unas 100, no 160. Lo que no cabe, sobra.
- Tres o cuatro sitios en todo el video, y se vuelve a ellos: si cada frase estrena sitio, quien mira se pierde. Lo que cambia es el plano (de lejos, de cerca, por detras) y lo que hace la cosa.
- La imagen hace lo que dice la palabra, en esa palabra: si "rompe", se rompe ahi.`
export const EJEMPLO = `EJEMPLO, molde A, 9 escenas, unos 54 s. Fijate en que cada frase contesta la duda de la anterior:
idea: {"pregunta":"¿Como se rompe un puente solo andando?","respuesta":"Pisaban todos al mismo ritmo y cada paso empujaba el puente un poco mas"}
1. Setenta y cuatro soldados rompieron un puente, y lo único que hicieron fue andar.  -> ¿Andando? ¿Como?
2. Volvían al cuartel en mil ochocientos treinta y uno, cerca de Mánchester, marchando todos al mismo paso.  -> ¿Y que paso en el puente?
3. A mitad del puente notaron que el suelo se movía con ellos, y les hizo tanta gracia que se pusieron a silbar.  -> ¿Por que se movia?
4. Pero cada pisada caía justo cuando el puente ya se movía, así que lo empujaba un poco más.  -> ¿Tan poco basta?
5. Es lo que haces tú con un columpio: si empujas a tiempo, con muy poca fuerza sube altísimo.  -> ¿Hasta donde llego?
6. Hasta que se partió un perno, el puente cayó por un lado y unos cuarenta hombres acabaron en el río.  -> ¿Murieron?
7. Nadie murió, pero el ejército entendió que el problema no era el peso de los soldados, sino el ritmo.  -> ¿Que hicieron?
8. Por eso, desde entonces, los soldados tienen orden de romper el paso antes de cruzar un puente.  -> ¿Y a mi que?
9. Y si un día notas que un puente se mueve bajo tus pies, ya sabes lo que hacían mal aquellos setenta y cuatro.
OTRO, molde G, frases cortas encadenadas (inventado): "Alguien robó anoche la receta de la bebida más vendida del mundo. La fábrica lo cuenta en su comunicado, pero se salta una palabra: la mezcla. La receta es la lista de la compra. La mezcla es saber cocinarla. Con la receta y la mezcla, cualquiera haría la bebida en su garaje. La fábrica dice que la receta ha volado. De la mezcla, ni palabra."
MAL, y es lo que no se graba: "Entrenar cuando nadie ve... ...nadie cree en ti. Un golpe que deberías haber recibido. El verdadero poder es levantar a otros." Suena bien y no cuenta nada: ¿quien?, ¿que quiere?, ¿que le pasa?
MAL: "Chicago, 1932. Afuera, ventisca brutal. ¿El apaño? Alejar el balón diez yardas." Hay historia, pero quien no la conozca no la entiende: falta decir por que cada cosa lleva a la otra.`
export const METODO = `COMO ESCRIBIR UN GUION QUE SE ENTIENDE Y ENGANCHA. En este orden:
1. LA IDEA, antes que nada: la pregunta que se queda en la cabeza tras el gancho y la respuesta, en una frase cada una. Si la respuesta no sorprende o no se la contarias a un amigo, cambia de idea.
2. CUENTALA DE UN TIRON, para ti, como en un bar a alguien que no sabe nada del tema: "resulta que... pero... asi que...". Ese texto ya es el guion. No escribas escenas sueltas para luego pegarlas.
3. CINCO GANCHOS para esa historia. El bueno: alguien o algo concreto, hace o le pasa algo que no cuadra, y no se dice por que. 18 palabras como mucho.
4. CORTALO en escenas: una frase acabada por escena, de 8 a 20 palabras, entre 10 y 14 por minuto. En cada una, "abre": lo que se pregunta quien la acaba de oir. La siguiente lo contesta. Si no se pregunta nada, sobra.
5. EL FINAL contesta la pregunta y nombra otra vez lo del gancho. Sin despedida ni "sigueme".
Explica cada cosa rara la primera vez que sale. Una comparacion de casa para lo dificil. Dos o tres cifras y dos o tres nombres, no mas.
${RITMO}
${MOLDES}
${EJEMPLO}
Guardalo asi: guion {"idea":{"pregunta":"...","respuesta":"..."},"ganchos":["...","...","...","...","..."],"escenas":[{"voz":"...","abre":"...","plano":"..."}]}`
export const REPASO = `BORRADOR. Ahora haz de alguien que no sabe nada del tema y solo lo oye una vez, sin verlo. Lee "hilo" de arriba abajo:
1. En cada frase, ¿se sabe quien, que hace y por que? Donde tengas que explicar algo por fuera, falta en el guion.
2. ¿La frase siguiente contesta de verdad lo que pone en "abre"? Si no, cambia una de las dos.
3. ¿Que frase se puede borrar sin que se note? Borrala.
4. ¿El gancho es el mejor de los cinco? ¿Que diria al mandarselo a un amigo?
Reescribe lo que falle, aunque sea entero, y vuelve a guardar con "guion". Hasta entonces no se graba la voz.`
