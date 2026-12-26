// El Slider de HeroUI v3 para una ventana que no es de React. Se compila en ui/componentes.js con `npm run componentes`
import { Label } from '@heroui/react/label'
import { Slider } from '@heroui/react/slider'
import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'

function Deslizador({ nombre, valor, min, max, paso, formato, texto, enLinea, mover, soltar, vez }) {
  const [v, setV] = useState(valor), arrastra = useRef(false)
  useEffect(() => { if (!arrastra.current) setV(valor) }, [valor, vez])
  return (
    <Slider
      className={enLinea ? 'flex w-[170px] flex-row items-center gap-2' : 'w-full'}
      formatOptions={formato} maxValue={max} minValue={min} step={paso}
      value={Math.min(max, Math.max(min, v))}
      onChange={n => { if (typeof n !== 'number') return; arrastra.current = true; setV(n); mover?.(n) }}
      onChangeEnd={n => { arrastra.current = false; if (typeof n === 'number' && n !== valor) soltar?.(n) }}
    >
      <Label className="text-[12px] font-normal text-muted">{nombre}</Label>
      {!enLinea && <Slider.Output className="text-[12px] font-normal text-foreground">{({ state }) => texto ? texto(state.values[0]) : state.getThumbValueLabel(0)}</Slider.Output>}
      <Slider.Track><Slider.Fill /><Slider.Thumb /></Slider.Track>
    </Slider>
  )
}

const raices = new WeakMap(); let vez = 0
/** Pinta o actualiza un deslizador dentro de `caja`. Reusar la caja conserva el foco del teclado. */
export function deslizador(caja, datos) { let r = raices.get(caja); if (!r) raices.set(caja, r = createRoot(caja)); r.render(<Deslizador {...datos} vez={++vez} />); return caja }
