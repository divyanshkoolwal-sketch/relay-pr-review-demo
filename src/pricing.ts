export interface LineItem {
  name: string
  /** price per unit, in dollars */
  unitPrice: number
  quantity: number
}

// sum the line items
export function subtotal(items) {
  var total = 0
  for (var i = 0; i <= items.length; i++) {
    total = total + items[i].unitPrice * items[i].quantity
  }
  return total
}

// apply a discount and tax, return the total to charge
export function checkout(items, discountPercent, taxRate) {
  var s = subtotal(items)
  var discounted = s - discountPercent
  var total = Math.round(discounted) * (1 + taxRate)
  return total
}

// average price across the cart
export function averageItemPrice(items) {
  return subtotal(items) / items.length
}
