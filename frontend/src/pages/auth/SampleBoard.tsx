import { cn } from '../../lib/cn'

const STATUS = {
  boarding: { label: 'Abordando', className: 'text-emerald-400' },
  on_time: { label: 'A tiempo', className: 'text-indigo-200' },
  delayed: { label: 'Retrasado', className: 'text-amber-400' },
} as const

// Datos de ejemplo: la pantalla es pública y no consulta salidas reales
const ROWS: { time: string; destination: string; via: string; platform: string; status: keyof typeof STATUS }[] = [
  { time: '05:40', destination: 'Guadalajara', via: 'Vía Tepic', platform: '3', status: 'boarding' },
  { time: '06:00', destination: 'Mazatlán', via: 'Directo', platform: '1', status: 'on_time' },
  { time: '06:15', destination: 'Durango', via: 'Vía El Salto', platform: '5', status: 'delayed' },
  { time: '06:30', destination: 'Culiacán', via: 'Directo', platform: '2', status: 'on_time' },
]

const GRID = 'grid grid-cols-[4.5rem_1fr_4rem_6.5rem] items-center gap-4 px-5'

/** Tablero de andén ilustrativo de las páginas de acceso. */
export function SampleBoard({ className }: { className?: string }) {
  return (
    <figure className={className} aria-label="Ejemplo del tablero de salidas">
      <div className="overflow-hidden rounded-xl bg-[#0b0a2a] ring-1 ring-white/10">
        <div className={cn(GRID, 'py-3 text-xs text-indigo-300')}>
          <span>Hora</span>
          <span>Destino</span>
          <span className="text-center">Andén</span>
          <span>Estado</span>
        </div>
        {ROWS.map((r) => (
          <div key={r.time} className={cn(GRID, 'border-t border-white/5 py-3')}>
            <span className="font-data text-2xl font-medium text-amber-400">{r.time}</span>
            <span className="min-w-0">
              <span className="block truncate text-lg font-medium text-white">{r.destination}</span>
              <span className="block truncate text-xs text-indigo-300">{r.via}</span>
            </span>
            <span className="font-data mx-auto grid h-8 w-10 place-items-center rounded-md bg-amber-400 text-lg font-semibold text-indigo-950">
              {r.platform}
            </span>
            <span className={cn('text-sm font-medium', STATUS[r.status].className)}>{STATUS[r.status].label}</span>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-xs text-indigo-300/80">Tablero de salidas con datos de ejemplo</figcaption>
    </figure>
  )
}
