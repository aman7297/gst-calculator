import { memo, useEffect, useId, useRef, useState } from 'react'
import Tooltip from './Tooltip.jsx'

function InputField({
  label,
  tooltip,
  prefix,
  suffix,
  value,
  onChange,
  min = 0,
  max,
  step = 1
}) {
  const inputId = useId()
  const tooltipId = tooltip ? `${inputId}-tip` : undefined

  // Local "draft" string absorbs keystrokes so the field never snaps to
  // 0 while clearing/retyping. It only resyncs from the external `value`
  // prop while the field is NOT focused — resyncing during active typing
  // would fight the user's own keystrokes on every render.
  const [draft, setDraft] = useState(String(value))
  const isFocusedRef = useRef(false)

  useEffect(() => {
    if (!isFocusedRef.current) {
      setDraft(String(value))
    }
  }, [value])

  const handleFocus = () => {
    isFocusedRef.current = true
  }

  const handleChange = (e) => {
    const raw = e.target.value
    setDraft(raw)
    const parsed = parseFloat(raw)
    if (!Number.isNaN(parsed)) onChange(parsed)
  }

  const handleBlur = () => {
    isFocusedRef.current = false
    let parsed = parseFloat(draft)
    if (Number.isNaN(parsed)) parsed = min
    if (min !== undefined) parsed = Math.max(min, parsed)
    if (max !== undefined) parsed = Math.min(max, parsed)
    onChange(parsed)
    setDraft(String(parsed))
  }

  return (
    <div className="mb-6">
      <label htmlFor={inputId} className="mb-2 flex items-center gap-2 text-sm font-medium text-white/80">
        {label}
        {tooltip && <Tooltip id={tooltipId} text={tooltip} />}
      </label>
      <div className="flex items-center rounded-lg border border-white/10 bg-white/5 px-3.5 backdrop-blur-md transition focus-within:border-brand-cyan/60 focus-within:ring-1 focus-within:ring-brand-cyan/40">
        {prefix && (
          <span className="mr-1.5 text-white/50" aria-hidden="true">
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          type="number"
          inputMode="decimal"
          value={draft}
          min={min}
          max={max}
          step={step}
          aria-describedby={tooltipId}
          onFocus={handleFocus}
          onChange={handleChange}
          onBlur={handleBlur}
          className="w-full border-none bg-transparent py-3.5 text-[15px] text-white placeholder-white/30 outline-none"
        />
        {suffix && <span className="whitespace-nowrap text-sm text-white/50">{suffix}</span>}
      </div>
    </div>
  )
}

export default memo(InputField)
