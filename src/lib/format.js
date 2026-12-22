const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })

export const formatPrice = (price) => (price === 0 ? 'Free' : rupiah.format(price))

export const getDiscountedPrice = (price, discountPercent) => Math.round((price * (100 - discountPercent)) / 100)

/** items: [{ game, quantity }] */
export function getBagTotals(items) {
  const subtotal = items.reduce((sum, { game, quantity }) => sum + game.price * quantity, 0)
  const total = items.reduce((sum, { game, quantity }) => sum + game.final_price * quantity, 0)
  return { subtotal, savings: subtotal - total, total }
}
