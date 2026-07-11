/**
 * Computes GST breakdown from raw inputs. Pure function — no React,
 * no side effects — so it can be tested in isolation.
 *
 * @param {number} amount
 * @param {number} ratePercent
 * @param {'exclusive'|'inclusive'} mode
 *   'exclusive' — amount is the pre-tax value; GST is added on top.
 *   'inclusive' — amount already includes GST; GST is extracted from it.
 */
export function computeGST(amount, ratePercent, mode) {
  if (!(amount > 0) || !(ratePercent >= 0)) {
    return { netAmount: NaN, gstAmount: NaN, grossAmount: NaN }
  }

  if (mode === 'exclusive') {
    const netAmount = amount
    const gstAmount = amount * (ratePercent / 100)
    const grossAmount = netAmount + gstAmount
    return { netAmount, gstAmount, grossAmount }
  }

  // inclusive: amount is the tax-inclusive (gross) value.
  const netAmount = amount / (1 + ratePercent / 100)
  const gstAmount = amount - netAmount
  const grossAmount = amount
  return { netAmount, gstAmount, grossAmount }
}

/**
 * Splits a total GST amount into CGST+SGST (intra-state supply) or
 * IGST (inter-state supply), per how GST is actually structured in India.
 *
 * @param {number} gstAmount
 * @param {'intra'|'inter'} supplyType
 */
export function splitGST(gstAmount, supplyType) {
  if (!Number.isFinite(gstAmount)) {
    return { cgst: NaN, sgst: NaN, igst: NaN }
  }
  if (supplyType === 'intra') {
    return { cgst: gstAmount / 2, sgst: gstAmount / 2, igst: 0 }
  }
  return { cgst: 0, sgst: 0, igst: gstAmount }
}
