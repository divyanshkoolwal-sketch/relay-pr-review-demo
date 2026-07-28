export interface LineItem {
  name: string
  /** price per unit, in dollars */
  unitPrice: number
  quantity: number
}

/** Sum every line item's unitPrice × quantity. */
export function subtotal(items: LineItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
}

/**
 * Apply a percentage discount to the subtotal, then apply tax, and
 * return the result rounded to cents (2 decimal places).
 *
 * @param items line items making up the cart
 * @param discountPercent e.g. 10 means 10% off
 * @param taxRate e.g. 0.08 means 8% tax
 */
export function checkout(
  items: LineItem[],
  discountPercent: number,
  taxRate: number
): number {
  const base = subtotal(items)
  const discounted = base * (1 - discountPercent / 100)
  const taxed = discounted * (1 + taxRate)
  return Math.round(taxed * 100) / 100
}

/**
 * Average of each line item's total (unitPrice × quantity).
 * Safe on an empty cart — returns 0 instead of NaN/Infinity.
 */
export function averageItemPrice(items: LineItem[]): number {
  if (items.length === 0) {
    return 0
  }
  const lineTotals = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  )
  return lineTotals / items.length
}
