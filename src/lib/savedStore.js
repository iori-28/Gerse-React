export const MAX_QUANTITY = 9

const slugList = (value) => (Array.isArray(value) ? [...new Set(value.filter((slug) => typeof slug === 'string'))] : [])

/** Reads the localStorage text. Anything corrupt or missing becomes an empty bag, wishlist and library. */
export function parseSavedStore(text) {
  let data
  try {
    data = JSON.parse(text)
  } catch {
    data = null
  }
  const bag = Object.entries(data?.bag ?? {}).filter(
    ([, quantity]) => Number.isInteger(quantity) && quantity >= 1 && quantity <= MAX_QUANTITY,
  )
  return { bag: Object.fromEntries(bag), wishlist: slugList(data?.wishlist), owned: slugList(data?.owned) }
}
