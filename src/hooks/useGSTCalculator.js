import { useMemo, useState } from 'react'
import { computeGST, splitGST } from '../utils/gstMath.js'

export function useGSTCalculator({
  initialAmount = 10000,
  initialRate = 18,
  initialMode = 'exclusive',
  initialSupplyType = 'intra'
} = {}) {
  const [amount, setAmount] = useState(initialAmount)
  const [rate, setRate] = useState(initialRate)
  const [mode, setMode] = useState(initialMode)
  const [supplyType, setSupplyType] = useState(initialSupplyType)

  const results = useMemo(() => {
    const { netAmount, gstAmount, grossAmount } = computeGST(amount, rate, mode)
    const { cgst, sgst, igst } = splitGST(gstAmount, supplyType)
    return { netAmount, gstAmount, grossAmount, cgst, sgst, igst }
  }, [amount, rate, mode, supplyType])

  return {
    amount,
    rate,
    mode,
    supplyType,
    setAmount,
    setRate,
    setMode,
    setSupplyType,
    ...results
  }
}
