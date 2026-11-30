import organizador from '../assets/products/organizador.svg'
import cubetaTapa from '../assets/products/cubeta-tapa.svg'
import canasta from '../assets/products/canasta.svg'
import garrafon from '../assets/products/garrafon.svg'
import recipienteSet from '../assets/products/recipiente-set.svg'
import frasco from '../assets/products/frasco.svg'

const items = [
  { src: organizador, left: '5%', width: '34%', shelfTop: 88, delay: '200ms' },
  { src: cubetaTapa, left: '37%', width: '28%', shelfTop: 88, delay: '290ms' },
  { src: canasta, left: '63%', width: '32%', shelfTop: 88, delay: '380ms' },
  { src: garrafon, left: '8%', width: '28%', shelfTop: 52, delay: '470ms' },
  { src: recipienteSet, left: '37%', width: '26%', shelfTop: 52, delay: '560ms' },
  { src: frasco, left: '65%', width: '20%', shelfTop: 52, delay: '650ms' },
]

export default function HeroShelf() {
  return (
    <div
      role="img"
      aria-label="Anaquel con botellón de agua, recipientes, frasco, caja organizadora, cubeta con tapa y canasto para ropa"
      className="relative aspect-[4/3.3] lg:aspect-[5/4] rounded-panel bg-rojo overflow-hidden"
      style={{ boxShadow: 'inset 0 -10px 0 rgb(0 0 0 / .12), inset 0 2px 0 rgb(255 255 255 / .18), var(--shadow-float)' }}
    >
      {[52, 88].map((top) => (
        <div key={top} aria-hidden="true" className="absolute left-[6%] right-[6%] animate-fade-in" style={{ top: `${top}%` }}>
          <div className="h-[clamp(8px,2.4%,14px)] min-h-2 rounded-md bg-white" />
          <div className="mt-0.5 mx-2 h-2 rounded-full bg-black/10 blur-[2px]" />
        </div>
      ))}

      {items.map((it, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="absolute translate-y-[9%]"
          style={{ left: it.left, width: it.width, bottom: `calc(${100 - it.shelfTop}% - 1px)` }}
        >
          <img src={it.src} alt="" width="240" height="240" className="w-full h-auto animate-drop-in" style={{ animationDelay: it.delay }} />
        </div>
      ))}

      <div
        aria-hidden="true"
        className="absolute right-[7%] top-[88%] origin-top animate-swing-in flex flex-col items-center"
        style={{ animationDelay: '760ms', transform: 'rotate(-4deg)' }}
      >
        <div className="w-px h-3.5 bg-white/80" />
        <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-1.5 text-[0.8125rem] font-semibold text-grafito shadow-card whitespace-nowrap">
          <span className="size-1.5 rounded-full bg-niebla border border-linea" />
          Varios colores
        </div>
      </div>
    </div>
  )
}
