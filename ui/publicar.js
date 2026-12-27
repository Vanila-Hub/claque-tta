// La pantalla Publicar: temas con prioridad, la semana y la cuenta de YouTube. Aprobar es siempre cosa de la persona.
import { cual, tr, tx } from '../nucleo/idioma.js'
const $ = i => document.getElementById(i), el = (n, c, x) => { const e = document.createElement(n); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e }
const PRI = [[1, tx('Baja')], [2, tx('Media')], [3, tx('Alta')]], EST = { idea: tx('Por hacer'), haciendo: tx('Haciéndose'), cortado: tx('A medias'), revisar: tx('Para revisar'), subiendo: tx('Subiendo'), programado: tx('Programado'), publicado: tx('Publicado'), subido: tx('En tu canal'), libre: tx('Libre'), pasado: '' }
const MAS = '<svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10"/></svg>', FUERA = '<svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg>'
const local = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d) }, clave = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, mueve = (s, n) => { const d = local(s); d.setDate(d.getDate() + n); return clave(d) }
/** o: C (puente), aviso, entra(vista) -> proyecto y conversacion listos, pide(texto) -> espera a la IA, abre(ruta), ia() -> si hay una conectada, conectaIA, parado() */
export function publicar(o) {
  const { C, aviso } = o; let V = null, dia0 = null, abierto = null, haciendo = null, conectando = false
  const sobre = $('publica'), dentro = () => !sobre.hidden, que = async (q, a) => { try { V = await C.publicar(q, ...(q === 'ver' ? [dia0] : [a, dia0])); pinta(); return true } catch (e) { $('pubm').textContent = tr(e.message); return false } }
  const lista = q => V.dias.filter(d => d.estado === q), fecha = (d, x) => local(d).toLocaleDateString(cual(), x)
  /** Si a esta semana ya no le queda ningun dia, se ensena la que viene. */
  const adelanta = async () => { if (dia0 === null && V.dias.every(d => ['pasado', 'libre'].includes(d.estado)) && (V.temas.length || V.dias[6].dia === clave(new Date()))) { dia0 = mueve(V.dias[0].dia, 7); await que('ver') } }
  async function entrar(d, justo) { dia0 = d ?? dia0; $('pubm').textContent = ''; if (await que('ver')) { if (!justo) await adelanta(); sobre.hidden = false; document.body.classList.add('enpublica'); if (!V.temas.length) $('ptn').focus() } }
  function salir() { sobre.hidden = true; document.body.classList.remove('enpublica') }
  function pinta() {
    if (!V) return; const yt = V.youtube, foco = document.activeElement?.dataset?.f
    $('pubt').replaceChildren(...V.temas.map(t => {
      const n = V.dias.filter(d => d.tema === t.id && d.estado !== 'pasado').length, c = el('article', 'celda tema'), h = el('header'), x = el('button', 'quita'), s = el('div', 'seg'); c.style.setProperty('--c', `var(--${t.color})`); x.type = 'button'; x.innerHTML = FUERA; x.title = x.ariaLabel = tx`Quitar ${t.nombre}`; x.dataset.f = 'x' + t.id; x.onclick = () => que('quitarTema', t.id)
      h.append(el('i'), el('b', '', t.nombre), x); s.role = 'group'; s.ariaLabel = tx`Prioridad de ${t.nombre}`; s.append(...PRI.map(([p, m]) => { const b = el('button', '', m); b.type = 'button'; b.dataset.f = t.id + p; b.setAttribute('aria-pressed', p === t.prioridad); b.onclick = () => que('tema', { id: t.id, prioridad: p }); return b })); c.append(h, el('small', 't2', n === 1 ? tx('1 vídeo esta semana') : tx`${n} vídeos esta semana`), s); return c
    }))
    const [a, b] = [V.dias[0].dia, V.dias[6].dia]; $('pubr').textContent = `${fecha(a, { day: 'numeric', month: 'short' })} – ${fecha(b, { day: 'numeric', month: 'short' })}`; $('pubh').value = V.ajustes.hora
    $('pubd').replaceChildren(...V.dias.map((d, i) => {
      const c = el('div', 'dia'), h = el('button', 'cual'), D = V.ajustes.dias, va = D.includes(i + 1); h.type = 'button'; h.dataset.f = 'd' + i; h.append(el('b', '', fecha(d.dia, { weekday: 'short' })), el('small', '', fecha(d.dia, { day: 'numeric' }))); h.setAttribute('aria-pressed', va); h.title = va ? tx('Publicas este día de la semana. Pulsa para descansar') : tx('Descansas este día de la semana. Pulsa para publicar'); h.onclick = () => que('ajustes', { dias: va ? D.filter(x => x !== i + 1) : [...D, i + 1] }); if (d.dia === clave(new Date())) h.classList.add('hoy')
      const k = el(d.tema ? 'button' : 'div', 'cart e-' + d.estado); if (d.tema) { k.type = 'button'; k.dataset.f = 'k' + d.dia; k.style.setProperty('--c', `var(--${d.color})`); k.onclick = () => ficha(d.dia); k.ariaLabel = `${fecha(d.dia, { weekday: 'long', day: 'numeric' })}. ${d.titulo ?? d.nombre}. ${EST[d.estado]}` }
      if (d.cartel) { const g = new Image(); g.alt = ''; g.onerror = () => g.remove(); g.src = `/cartel/${d.dia}/${d.cartel}`; k.append(g) } if (d.tema) k.append(el('span', 'dice', d.titulo ?? d.nombre)); if (d.estado === 'subiendo') { const p = el('progress'); p.value = d.progreso ?? 0; k.append(p) }
      c.append(h, k, el('small', 'est e-' + d.estado, d.error ? tx('Mira qué ha pasado') : EST[d.estado]), el('small', 't2', d.tema ? d.hora : '')); return c
    }))
    // un solo boton con acento: lo que toca ahora
    const ideas = [...lista('idea'), ...lista('cortado')], rev = lista('revisar'), g = $('pubgo'), pon = (x, f, no) => { g.hidden = !x; g.textContent = x || ''; g.onclick = f; g.disabled = !!no }
    if (haciendo) pon(tx('Parar'), () => { haciendo.fuera = true; C.charla('parar') }); else if (rev.length) pon(rev.length === 1 ? tx('Aprobar 1 vídeo') : tx`Aprobar ${rev.length} vídeos`, () => confirma(rev)); else if (ideas.length) pon(ideas.length === 1 ? tx('Hacer 1 vídeo') : tx`Hacer ${ideas.length} vídeos`, () => hazlos(ideas.map(d => d.dia))); else pon('')
    $('pubg2').hidden = haciendo || !rev.length || !ideas.length; $('pubg2').textContent = ideas.length === 1 ? tx('Hacer 1 vídeo') : tx`Hacer ${ideas.length} vídeos`; $('pubg2').onclick = () => hazlos(ideas.map(d => d.dia))
    $('pubs').textContent = !V.temas.length ? tx('Escribe de qué quieres hacer vídeos. Clipper los reparte por la semana.') : haciendo ? tx`Haciendo el vídeo ${haciendo.n} de ${haciendo.de}` : tx('Clipper hace los vídeos, tú los apruebas y salen a su hora.')
    // la cuenta
    $('yte').textContent = conectando ? tx('Acaba en tu navegador') : yt.conectada ? yt.canal ?? tx('Conectada') : yt.lista ? tx('Sin conectar') : tx('Falta el acceso de Google'); $('ytb').textContent = conectando ? tx('Cancelar') : yt.conectada ? tx('Desconectar') : yt.lista ? tx('Conectar') : tx('Elegir archivo'); $('ytp').hidden = yt.lista; $('yt').classList.toggle('si', yt.conectada)
    if (foco) sobre.querySelector(`[data-f="${CSS.escape(foco)}"]`)?.focus(); if (abierto && $('dv').open) estadoFicha()
  }
  async function conecta() {
    if (conectando) return C.publicar('cancelar').catch(() => {}); const y = V.youtube; if (y.conectada) return que('salir'); if (!y.lista) return que('acceso'); conectando = true; $('pubm').textContent = ''; pinta(); let r; try { V = await C.publicar('conectar', null, dia0); r = true } catch (e) { $('pubm').textContent = e.message === 'Cancelado' ? '' : tr(e.message) } conectando = false; pinta(); return r
  }
  /** Uno detras de otro, en el chat, a la vista. Se para con el mismo boton o con el del chat. */
  async function hazlos(L) {
    if (haciendo) return; if (!o.ia()) return o.conectaIA(); if (o.ocupada()) return $('pubm').textContent = tx('Espera a que termine la IA o pulsa Parar'); haciendo = { n: 0, de: L.length, fuera: false }; let bien = 0
    try { for (const d of L) { if (haciendo.fuera) break; haciendo.n++; pinta(); const { vista, mensaje } = await C.publicar('empezar', d); salir(); await o.entra(vista); const pide = await o.pide(mensaje); V = await C.publicar('hecho', d, dia0); const x = V.dias.find(x => x.dia === d); if (x?.estado === 'revisar') bien++; if (!pide) break } } catch (e) { aviso(e.message) } finally { haciendo = null }
    await entrar(); if (bien) $('pubm').textContent = bien === 1 ? tx('1 vídeo listo. Míralo y apruébalo.') : tx`${bien} vídeos listos. Míralos y apruébalos.`
  }
  // ---- la ficha de un dia ----
  const F = () => V.dias.find(d => d.dia === abierto)
  function ficha(d) {
    abierto = d; const v = F(), toca = ['revisar', 'cortado'].includes(v.estado) && v.proyecto; $('dvt').textContent = fecha(d, { weekday: 'long', day: 'numeric', month: 'long' }); $('dvn').textContent = v.nombre
    const f = $('fdv'); f.hidden = v.estado !== 'revisar'; f.titulo.value = v.titulo ?? ''; f.descripcion.value = v.descripcion ?? ''; f.etiquetas.value = (v.etiquetas ?? []).join(', '); f.fecha.value = d; f.hora.value = v.hora; f.visibilidad.value = v.visibilidad ?? 'publico'; f.hecho.checked = v.ia ?? true; f.ninos.checked = !!v.ninos; $('dvq').hidden = !toca; $('dve').textContent = ''; $('dv').classList.toggle('con', !!v.cartel); const g = $('dvi'); if (v.cartel) g.src = `/cartel/${d}/${v.cartel}`; else g.removeAttribute('src'); estadoFicha(); cuenta(); if (!$('dv').open) $('dv').showModal()
  }
  function cuenta() { const f = $('fdv'), n = f.titulo.value.length; $('dvc').textContent = `${n}/100`; const oculto = f.visibilidad.value !== 'publico'; $('dvh').textContent = oculto ? tx('Se sube en cuanto lo apruebes, sin fecha de salida.') : tx('Se sube al aprobarlo y YouTube lo publica a esa hora, aunque tu ordenador esté apagado.') }
  function estadoFicha() {
    const v = F(); if (!v) return $('dv').close(); if (v.estado !== 'revisar') $('fdv').hidden = true; const en = q => q.includes(v.estado); $('dvs').textContent = v.error ? tr(v.error) : v.estado === 'subiendo' ? tx`Subiendo: ${Math.round((v.progreso ?? 0) * 100)} %` : v.estado === 'programado' ? tx`Programado para las ${v.hora}. Para cambiarlo o quitarlo, ve a YouTube Studio.` : EST[v.estado]; $('dvs').classList.toggle('mal', !!v.error)
    $('dvhaz').hidden = !en(['idea', 'cortado']); $('dvhaz').textContent = v.estado === 'cortado' ? tx('Seguir con el vídeo') : tx('Hacer el vídeo'); $('dvhaz').disabled = !!haciendo; $('dvver').hidden = !v.proyecto || en(['haciendo']); $('dvsi').hidden = !en(['revisar']); $('dvpara').hidden = !en(['subiendo']); $('dvst').hidden = !en(['programado', 'publicado', 'subido'])
  }
  /** Guarda lo escrito. Devuelve si ha ido bien. */
  async function guarda() { const v = F(), f = $('fdv'); if (v?.estado !== 'revisar') return true; try { V = await C.publicar('editar', { dia: abierto, titulo: f.titulo.value, descripcion: f.descripcion.value, etiquetas: f.etiquetas.value, a: f.fecha.value || abierto, hora: f.hora.value, visibilidad: f.visibilidad.value, ia: f.hecho.checked, ninos: f.ninos.checked }, dia0); abierto = V.dia; if (!F()) { dia0 = abierto; V = await C.publicar('ver', dia0) } $('dve').textContent = ''; pinta(); return true } catch (e) { $('dve').textContent = tr(e.message); return false } }
  const cierra = async () => { if (await guarda()) $('dv').close() }
  // ---- aprobar: se ve justo lo que va a salir ----
  let van = []
  function confirma(L) { van = L.map(d => d.dia); if (!V.youtube.conectada) { $('pubm').textContent = tx('Conecta tu cuenta de YouTube para aprobar.'); return $('ytb').focus() } $('dol').replaceChildren(...L.map(d => { const l = el('li'); l.append(el('b', '', d.titulo ?? d.nombre), el('small', 't2', d.visibilidad === 'oculto' ? tx('Oculto, se sube ahora') : d.visibilidad === 'privado' ? tx('Privado, se sube ahora') : `${fecha(d.dia, { weekday: 'long', day: 'numeric', month: 'long' })}, ${d.hora}`)); return l })); $('dot').textContent = L.length === 1 ? tx('¿Subir este vídeo a YouTube?') : tx`¿Subir estos ${L.length} vídeos a YouTube?`; $('doe').textContent = V.youtube.canal ? tx`Irán a tu canal ${V.youtube.canal}.` : tx('Irán al canal que elegiste al conectar.'); $('do').showModal(); $('dosi').focus() }
  $('dosi').onclick = async () => { $('dosi').disabled = true; try { V = await C.publicar('aprobar', van, dia0); $('do').close(); $('dv').close(); pinta() } catch (e) { $('doe').textContent = tr(e.message) } finally { $('dosi').disabled = false } }; $('dono').onclick = () => $('do').close()
  $('fdv').onsubmit = e => e.preventDefault(); $('fdv').oninput = cuenta; $('dv').addEventListener('cancel', e => { e.preventDefault(); cierra() }); $('dvx').onclick = cierra; $('dvsi').onclick = async () => { if (await guarda()) confirma([F()]) }; $('dvhaz').onclick = () => { $('dv').close(); hazlos([abierto]) }; $('dvpara').onclick = () => que('parar', abierto); $('dvst').onclick = () => C.publicar('estudio', abierto).catch(e => aviso(e.message))
  $('dvver').onclick = async () => { if (!await guarda()) return; try { const r = await C.publicar('abrir', abierto); $('dv').close(); if (await o.abre(r)) salir() } catch (e) { $('dve').textContent = tr(e.message) } }; $('dvq').onclick = async () => { if (await que('quitar', abierto)) $('dv').close() }
  $('fpt').onsubmit = async e => { e.preventDefault(); const n = $('ptn').value.trim(); if (!n) return $('ptn').focus(); $('pubm').textContent = ''; if (await que('tema', { nombre: n })) { $('ptn').value = ''; await adelanta() } $('ptn').focus() }; $('pubh').onchange = () => $('pubh').value && que('ajustes', { hora: $('pubh').value }); $('puba').onclick = () => entrar(mueve(V.dias[0].dia, -7)); $('pubp').onclick = () => entrar(mueve(V.dias[0].dia, 7)); $('pubhoy').onclick = () => { dia0 = null; entrar(null, true) }; $('ytb').onclick = conecta; $('pubx').onclick = salir
  for (const b of sobre.querySelectorAll('[data-web]')) b.onclick = () => C.enlace(b.dataset.web); $('ptm').innerHTML = MAS
  C.al('publicar', x => { if (!V) return; if (x.dia && x.progreso !== undefined) { const v = V.dias.find(d => d.dia === x.dia); if (v?.estado === 'subiendo') { v.progreso = x.progreso; pinta() } } else if (dentro()) que('ver') })
  return { entrar, salir, dentro, ficha, get haciendo() { return !!haciendo } }
}
