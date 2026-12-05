import type { Word } from './vocabulary'
export const normalizeSearch = (value: string) => value.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ё/g, 'е').replace(/\s+/g, ' ').trim()
export function searchWords(words: Word[], query: string, category = 'Все слова'): Word[] {
  const normalized = normalizeSearch(query)
  const digits = normalized.replace(/[\s.,_]/g, '')
  const numeric = /^\d+$/.test(digits)
  return words.filter(word => {
    if (category !== 'Все слова' && word.category !== category) return false
    if (!normalized) return true
    if (numeric) {
      const number = word.es.match(/^[\d\s]+(?=·)/)?.[0].replace(/\s/g, '')
      return number === digits
    }
    return normalizeSearch(`${word.es} ${word.ru} ${word.category} ${word.note ?? ''}`).includes(normalized)
  })
}
