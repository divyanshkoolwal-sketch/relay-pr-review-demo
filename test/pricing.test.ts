import { test } from 'node:test'
import assert from 'node:assert/strict'
import { subtotal, checkout, averageItemPrice, type LineItem } from '../src/pricing.ts'

const cart: LineItem[] = [
  { name: 'Widget', unitPrice: 9.99, quantity: 3 },
  { name: 'Gadget', unitPrice: 24.5, quantity: 1 },
]

test('subtotal sums unitPrice × quantity across line items', () => {
  assert.equal(subtotal(cart), 9.99 * 3 + 24.5 * 1)
})

test('subtotal is 0 for an empty cart', () => {
  assert.equal(subtotal([]), 0)
})

test('checkout applies percentage discount then tax, rounded to cents', () => {
  const items: LineItem[] = [{ name: 'Item', unitPrice: 100, quantity: 1 }]
  // 100 -> 10% off -> 90 -> +8% tax -> 97.2
  assert.equal(checkout(items, 10, 0.08), 97.2)
})

test('checkout rounds only the final amount to 2 decimals', () => {
  const items: LineItem[] = [{ name: 'Item', unitPrice: 10, quantity: 3 }]
  // 30 -> 15% off -> 25.5 -> +7.25% tax -> 27.34875 -> rounds to 27.35
  assert.equal(checkout(items, 15, 0.0725), 27.35)
})

test('checkout with 0 discount and 0 tax returns the subtotal rounded to cents', () => {
  const items: LineItem[] = [{ name: 'Item', unitPrice: 19.999, quantity: 1 }]
  assert.equal(checkout(items, 0, 0), 20)
})

test('checkout handles an empty cart as 0', () => {
  assert.equal(checkout([], 10, 0.08), 0)
})

test('averageItemPrice returns the average of line totals', () => {
  const items: LineItem[] = [
    { name: 'A', unitPrice: 10, quantity: 2 }, // 20
    { name: 'B', unitPrice: 5, quantity: 1 }, // 5
  ]
  assert.equal(averageItemPrice(items), 12.5)
})

test('averageItemPrice is 0 (not NaN/Infinity) for an empty cart', () => {
  const result = averageItemPrice([])
  assert.equal(result, 0)
  assert.notEqual(Number.isNaN(result), true)
  assert.notEqual(result, Infinity)
})
