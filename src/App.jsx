import GSTCalculator from './components/GSTCalculator.jsx'
import GSTExplainer from './components/GSTExplainer.jsx'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-ink">
      {/* Ambient background glow — purely decorative, hidden from assistive tech */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-brand-cyan/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-brand-violet/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-brand/10 blur-3xl"
      />

      <div className="relative z-10 flex flex-col items-center gap-16 px-5 py-16">
        <div className="w-full max-w-3xl">
          <GSTCalculator />
        </div>
        <GSTExplainer />
      </div>
    </div>
  )
}
