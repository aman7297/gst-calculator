import { computeGST, splitGST } from '../../utils/gstMath.js'
import { formatINR } from '../../utils/formatCurrency.js'

// Example computed through the same computeGST()/splitGST() used by the
// live calculator, rather than hardcoded, so these numbers can never
// drift out of sync with the actual formula.
const EXAMPLE_AMOUNT = 10000
const EXAMPLE_RATE = 18

export default function WorkedExample() {
  const { netAmount, gstAmount, grossAmount } = computeGST(EXAMPLE_AMOUNT, EXAMPLE_RATE, 'exclusive')
  const { cgst, sgst } = splitGST(gstAmount, 'intra')

  return (
    <section aria-labelledby="example-heading" className="w-full max-w-2xl text-white">
      <h2 id="example-heading" className="font-display text-xl font-bold mb-2.5">
        Example of GST
      </h2>
      <div className="mb-3.5 h-[3px] w-10 rounded-full bg-gradient-to-r from-brand-cyan to-brand-violet" />

      <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="bg-gradient-to-r from-brand-cyan via-brand to-brand-violet px-6 py-3.5 font-display text-sm font-bold">
          A product priced at {formatINR(EXAMPLE_AMOUNT)}, sold within the same state, at{' '}
          {EXAMPLE_RATE}% GST
        </div>

        <div className="px-6 py-6">
          <div className="divide-y divide-white/10 text-sm">
            <div className="flex justify-between py-2">
              <span className="text-white/55">Amount before GST</span>
              <span className="font-semibold">{formatINR(netAmount)}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-white/55">GST rate</span>
              <span className="font-semibold">{EXAMPLE_RATE}%</span>
            </div>
          </div>

          <ol className="mt-4 list-decimal space-y-1.5 pl-5 font-display text-sm text-white/60">
            <li>
              {formatINR(EXAMPLE_AMOUNT)} × ({EXAMPLE_RATE} ÷ 100) = {formatINR(gstAmount)} GST
            </li>
            <li>
              Split evenly: CGST {formatINR(cgst)} + SGST {formatINR(sgst)}
            </li>
            <li>
              {formatINR(EXAMPLE_AMOUNT)} + {formatINR(gstAmount)} = {formatINR(grossAmount)} final price
            </li>
          </ol>

          <div className="mt-5 rounded-lg bg-gradient-to-r from-brand-cyan via-brand to-brand-violet py-4 text-center font-display text-lg font-bold shadow-glow">
            Final price = {formatINR(grossAmount)}
          </div>
        </div>
      </div>
    </section>
  )
}
