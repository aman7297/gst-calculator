export default function FormulaCard() {
  return (
    <section aria-labelledby="formula-heading" className="w-full max-w-2xl text-white">
      <h2 id="formula-heading" className="font-display text-xl font-bold mb-2.5">
        GST formula
      </h2>
      <div className="mb-3.5 h-[3px] w-10 rounded-full bg-gradient-to-r from-brand-cyan to-brand-violet" />

      <div className="rounded-xl border border-white/10 bg-white/5 px-8 py-7 backdrop-blur-xl">
        <div className="mb-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-cyan">
            Add GST
          </p>
          <p className="font-display text-base font-bold">
            GST Amount = Amount × (Rate ÷ 100)
          </p>
          <p className="mt-1 font-display text-base font-bold">
            Final Price = Amount + GST Amount
          </p>
        </div>

        <div className="mb-6 h-px bg-white/10" />

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-cyan">
            Remove GST
          </p>
          <p className="font-display text-base font-bold">
            Original Amount = Final Price ÷ (1 + Rate ÷ 100)
          </p>
          <p className="mt-1 font-display text-base font-bold">
            GST Amount = Final Price − Original Amount
          </p>
        </div>

        <ul className="mt-6 space-y-1.5 pl-5 text-sm leading-relaxed text-white/65 [&>li]:list-disc">
          <li>
            <span className="font-semibold text-white">Intra-state</span> — GST splits evenly
            into CGST and SGST.
          </li>
          <li>
            <span className="font-semibold text-white">Inter-state</span> — the full amount is
            charged as IGST instead.
          </li>
        </ul>
      </div>
    </section>
  )
}
