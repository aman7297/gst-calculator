import { useMemo } from 'react'
import { useGSTCalculator } from '../hooks/useGSTCalculator.js'
import InputField from './InputField.jsx'
import ToggleGroup from './ToggleGroup.jsx'
import GSTResultsPanel from './GSTResultsPanel.jsx'

const MODE_OPTIONS = [
  { label: 'Add GST', value: 'exclusive' },
  { label: 'Remove GST', value: 'inclusive' }
]

const SUPPLY_OPTIONS = [
  { label: 'Same state', value: 'intra' },
  { label: 'Different state', value: 'inter' }
]

const RATE_OPTIONS = [
  { label: '3%', value: 3 },
  { label: '5%', value: 5 },
  { label: '12%', value: 12 },
  { label: '18%', value: 18 },
  { label: '28%', value: 28 }
]

export default function GSTCalculator() {
  const {
    amount,
    rate,
    mode,
    supplyType,
    setAmount,
    setRate,
    setMode,
    setSupplyType,
    netAmount,
    gstAmount,
    grossAmount,
    cgst,
    sgst,
    igst
  } = useGSTCalculator()

  const updatedOn = useMemo(
    () =>
      new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
    []
  )

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-9 py-8 shadow-2xl shadow-black/40 backdrop-blur-2xl">
      <h1 className="font-display text-[28px] font-bold text-white">
        Goods & Services Tax{' '}
        <span className="bg-gradient-to-r from-brand-cyan to-brand-violet bg-clip-text text-transparent">
          (GST) Calculator
        </span>
      </h1>
      <p className="mb-4 mt-1.5 text-sm text-white/50">
        Add or remove GST from an amount and see the CGST/SGST or IGST split
      </p>
      <div className="mb-4 h-1 w-14 rounded-full bg-gradient-to-r from-brand-cyan to-brand-violet shadow-glow" />
      <p className="mb-6 text-xs text-white/40">Updated on: {updatedOn}</p>

      <ToggleGroup label="Calculation type" options={MODE_OPTIONS} value={mode} onChange={setMode} />

      <InputField
        label={mode === 'exclusive' ? 'Amount (before GST)' : 'Amount (including GST)'}
        tooltip={
          mode === 'exclusive'
            ? 'The base price before GST is added'
            : 'The final price you already paid, which includes GST'
        }
        prefix="₹"
        value={amount}
        onChange={setAmount}
        step={100}
      />

      <InputField
        label="GST rate"
        tooltip="India's standard GST slabs are 5%, 12%, 18%, and 28%"
        suffix="%"
        value={rate}
        onChange={setRate}
        min={0}
        max={100}
        step={0.5}
      />

      <div className="-mt-3 mb-6 flex flex-wrap gap-2">
        {RATE_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setRate(opt.value)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
              rate === opt.value
                ? 'border-brand-cyan/60 bg-brand-cyan/10 text-brand-cyan'
                : 'border-white/10 text-white/50 hover:border-white/25 hover:text-white/80'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <ToggleGroup label="Place of supply" options={SUPPLY_OPTIONS} value={supplyType} onChange={setSupplyType} />

      <GSTResultsPanel
        netAmount={netAmount}
        gstAmount={gstAmount}
        grossAmount={grossAmount}
        cgst={cgst}
        sgst={sgst}
        igst={igst}
        supplyType={supplyType}
      />
    </div>
  )
}
