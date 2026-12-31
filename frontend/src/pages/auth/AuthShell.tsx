import type { ReactNode } from 'react'
import { Logo } from '../../components/layout/Logo'
import { SampleBoard } from './SampleBoard'

const YEAR = new Date().getFullYear()

/** Pantalla dividida de las páginas de acceso: panel de marca a la izquierda y formulario a la derecha. */
export function AuthShell({
  title,
  description,
  children,
}: {
  title: string
  description: ReactNode
  children: ReactNode
}) {
  return (
    <main className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      <section className="hidden bg-band p-12 text-white lg:flex lg:flex-col">
        <Logo />

        <div className="my-auto w-full max-w-3xl py-12">
          <h1 className="max-w-lg text-4xl text-balance leading-tight font-medium tracking-tight">
            Salidas, personal y flota de la central
          </h1>
          <p className="mt-4 max-w-lg text-lg text-indigo-200">
            Rutas, turnos, unidades y boletos en el mismo sistema, para que cada salida llegue a tiempo
          </p>
          <SampleBoard className="mt-12" />
        </div>

        <p className="text-sm text-indigo-300/80">© {YEAR} Central Camionera</p>
      </section>

      <section className="flex items-center justify-center bg-app p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <div className="mb-10 lg:hidden">
            <div className="inline-flex rounded-xl bg-band p-3 pr-5">
              <Logo />
            </div>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-fg">{title}</h2>
          <div className="mt-1.5 text-sm text-fg-muted">{description}</div>
          <div className="mt-8">{children}</div>
        </div>
      </section>
    </main>
  )
}

/** Mensaje de error de los formularios de acceso. */
export function FormError({ children }: { children: ReactNode }) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
    >
      {children}
    </div>
  )
}
