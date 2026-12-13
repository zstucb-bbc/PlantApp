import { useEffect, useState } from 'react'

const apiUrl = (import.meta.env.VITE_API_URL?.trim() || 'http://localhost:8000').replace(/\/+$/, '')

const healthStates = {
  checking: { label: 'Checking…', dot: 'bg-stone-400' },
  healthy: { label: 'Online', dot: 'bg-emerald-600' },
  unavailable: { label: 'Unavailable', dot: 'bg-amber-600' },
}

type HealthStatus = keyof typeof healthStates

export default function App() {
  const [status, setStatus] = useState<HealthStatus>('checking')

  useEffect(() => {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 5_000)
    let ignore = false

    async function checkHealth() {
      try {
        const response = await fetch(`${apiUrl}/api/v1/health`, { signal: controller.signal })
        const body: unknown = response.ok ? await response.json() : null
        const healthy = body !== null && typeof body === 'object' && 'status' in body && body.status === 'ok'
        if (!ignore) setStatus(healthy ? 'healthy' : 'unavailable')
      } catch {
        if (!ignore) setStatus('unavailable')
      } finally {
        window.clearTimeout(timeout)
      }
    }

    void checkHealth()
    return () => {
      ignore = true
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  const health = healthStates[status]

  return (
    <main className="grid min-h-screen place-items-center bg-stone-100 px-6 py-12 text-stone-900 antialiased">
      <section className="w-full max-w-xl rounded-3xl border border-stone-200 bg-white p-8 shadow-sm sm:p-12">
        <p className="text-sm font-semibold tracking-widest text-emerald-800 uppercase">Development</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Plant App Foundation</h1>
        <p className="mt-4 max-w-sm text-base leading-relaxed text-stone-600">
          This placeholder verifies the web app can reach the API.
        </p>
        <p role="status" className="mt-8 flex items-center gap-2 border-t border-stone-200 pt-5 text-sm">
          <span aria-hidden="true" className={`size-2 rounded-full ${health.dot}`} />
          <span className="font-semibold">API health:</span>
          <span className="text-stone-700">{health.label}</span>
        </p>
      </section>
    </main>
  )
}
