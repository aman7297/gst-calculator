const ADD_STEPS = [
  'Start with the amount before tax.',
  'Multiply it by the GST rate (as a decimal) to get the GST amount.',
  'Add the GST amount to the original amount to get the final price.'
]

const REMOVE_STEPS = [
  'Start with the final amount, which already includes GST.',
  'Divide it by (1 + GST rate as a decimal) to get the amount before tax.',
  'Subtract that from the final amount to see how much was GST.'
]

function StepList({ title, steps }) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-white">{title}</p>
      <ol className="list-decimal space-y-2 pl-5 marker:text-brand-cyan">
        {steps.map((step) => (
          <li key={step} className="text-sm leading-relaxed text-white/65">
            {step}
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function HowToCalculate() {
  return (
    <section aria-labelledby="how-to-calculate-heading" className="w-full max-w-2xl text-white">
      <h2 id="how-to-calculate-heading" className="font-display text-xl font-bold mb-2.5">
        How to calculate GST
      </h2>
      <div className="mb-3.5 h-[3px] w-10 rounded-full bg-gradient-to-r from-brand-cyan to-brand-violet" />
      <div className="grid gap-6 sm:grid-cols-2">
        <StepList title="Adding GST to a price" steps={ADD_STEPS} />
        <StepList title="Removing GST from a price" steps={REMOVE_STEPS} />
      </div>
    </section>
  )
}
