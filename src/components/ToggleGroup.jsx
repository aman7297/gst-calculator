import { memo } from 'react'

function ToggleGroup({ label, options, value, onChange }) {
  return (
    <div className="mb-6">
      {label && <p className="mb-2 text-sm font-medium text-white/80">{label}</p>}
      <div role="group" aria-label={label} className="inline-flex rounded-lg border border-white/10 bg-white/5 p-1">
        {options.map((opt) => {
          const active = opt.value === value
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              aria-pressed={active}
              className={`rounded-md px-3.5 py-2 text-sm font-medium transition ${
                active
                  ? 'bg-gradient-to-r from-brand-cyan to-brand-violet text-white shadow-glow'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default memo(ToggleGroup)
