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
