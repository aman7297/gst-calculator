import { formatINR } from '../utils/formatCurrency.js'

function ResultRow({ label, value, emphasize }) {
  return (
    <div className="flex items-baseline justify-between border-b border-white/10 py-4 last:border-b-0">
      <span className="text-xs font-semibold uppercase tracking-wide text-white/60">{label}</span>
      <span
        className={`font-display font-bold ${
          emphasize ? 'text-2xl text-brand-cyan' : 'text-lg text-white/85'
        }`}
      >
        {value}
      </span>
    </div>
  )
}

export default function GSTResultsPanel({ netAmount, gstAmount, grossAmount, cgst, sgst, igst, supplyType }) {
  return (
    <div
      className="mt-7 rounded-xl border border-white/10 bg-white/5 px-8 py-7 backdrop-blur-xl"
      aria-live="polite"
      aria-atomic="true"
    >
      <ResultRow label="Net amount" value={formatINR(netAmount)} />

      {supplyType === 'intra' ? (
        <>
          <ResultRow label="CGST" value={formatINR(cgst)} />
          <ResultRow label="SGST" value={formatINR(sgst)} />
        </>
      ) : (
        <ResultRow label="IGST" value={formatINR(igst)} />
      )}

      <ResultRow label="Total GST" value={formatINR(gstAmount)} />
      <ResultRow label="Gross amount" value={formatINR(grossAmount)} emphasize />

      <a
        href="https://udyogpay.in/"
        className="mt-5 block w-full rounded-lg bg-gradient-to-r from-brand-cyan via-brand to-brand-violet py-3.5 text-center text-[15px] font-semibold text-white shadow-glow transition hover:brightness-110"
      >
        Start accepting payments with UdyogPay
      </a>
    </div>
  )
}
