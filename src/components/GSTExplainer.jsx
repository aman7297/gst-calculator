import WhatIsGST from './explainer/WhatIsGST.jsx'
import HowToCalculate from './explainer/HowToCalculate.jsx'
import FormulaCard from './explainer/FormulaCard.jsx'
import WorkedExample from './explainer/WorkedExample.jsx'

export default function GSTExplainer() {
  return (
    <div className="flex w-full flex-col items-center gap-12">
      <WhatIsGST />
      <HowToCalculate />
      <FormulaCard />
      <WorkedExample />
    </div>
  )
}
