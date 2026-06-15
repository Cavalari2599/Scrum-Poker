// Card decks available for estimation. Each value is rendered on a card.
// Special cards: "?" = unsure, "☕" = needs a break (not counted in stats).

export const FIBONACCI_DECK = ['0', '1', '2', '3', '5', '8', '13', '21', '34', '?', '☕']

export const SPECIAL_CARDS = ['?', '☕']

/**
 * True when a card holds a countable numeric estimate (excludes "?" and "☕").
 * @param {string} value
 * @returns {boolean}
 */
export function isNumericCard(value) {
  return value != null && !SPECIAL_CARDS.includes(value) && !Number.isNaN(Number(value))
}
