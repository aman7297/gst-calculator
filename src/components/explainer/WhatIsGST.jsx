export default function WhatIsGST() {
  return (
    <section aria-labelledby="what-is-gst-heading" className="w-full max-w-2xl text-white">
      <h2 id="what-is-gst-heading" className="font-display text-xl font-bold mb-2.5">
        What is GST?
      </h2>
      <div className="mb-3.5 h-[3px] w-10 rounded-full bg-gradient-to-r from-brand-cyan to-brand-violet" />
      <p className="text-sm leading-relaxed text-white/65">
        Goods and Services Tax is India's unified indirect tax, charged as a percentage of the
        value of a sale. Depending on the transaction, it's split between the central and state
        governments as CGST and SGST for sales within the same state, or collected as a single
        IGST for sales across state lines.
      </p>
    </section>
  )
}
