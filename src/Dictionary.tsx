import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { vocabulary, type Word } from './vocabulary'
import { searchWords } from './search'

const categories = ['Все слова', 'Числа', 'Местоимения', 'Глаголы', 'Приветствия', 'Прилагательные', 'Слова уроков']
function VocabularyRow({ word }: { word: Word }) {
  return <div className="vocabulary-row"><span className="vocabulary-word" lang="es">{word.es}</span><span className="vocabulary-meaning" lang="ru">{word.ru}{word.note && <small>{word.note}</small>}</span><span className="vocabulary-category">{word.category}</span></div>
}
export default function Dictionary() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const category = params.get('category') ?? 'Все слова'
  const sort = params.get('sort') ?? 'original'
  const update = (key: string, value: string) => { const next = new URLSearchParams(params); if (value) next.set(key, value); else next.delete(key); setParams(next, { replace: true }) }
  const words = useMemo(() => {
    const matches = searchWords(vocabulary, query, category)
    if (sort === 'es' || sort === 'ru') matches.sort((a, b) => a[sort].localeCompare(b[sort], sort, { numeric: true }))
    return matches
  }, [query, category, sort])
  return <><section className="page-title"><div className="eyebrow">СЛОВА И ВЫРАЖЕНИЯ · A1</div><h1>Словарь</h1><p>Ищи на испанском, русском или по числу. Например: 10 000 или diez mil.</p></section><section className="quick-reference dictionary"><div className="vocabulary-heading"><label className="vocabulary-search"><Search size={20}/><input type="search" value={query} onChange={e => update('q', e.target.value)} placeholder="Испанский, русский или число…" aria-label="Поиск по словарю"/>{query && <button onClick={() => update('q', '')} aria-label="Очистить поиск"><X size={18}/></button>}</label><label className="sort-label">Порядок <select value={sort} onChange={e => update('sort', e.target.value)}><option value="original">Как в материалах</option><option value="es">Испанский А–Я</option><option value="ru">Русский А–Я</option></select></label></div><div className="vocabulary-filters" aria-label="Категории">{categories.map(item => <button key={item} aria-pressed={category === item} className={category === item ? 'selected' : ''} onClick={() => update('category', item)}>{item}</button>)}</div><p className="result-count" role="status">Найдено: {words.length}</p><div className="vocabulary-list">{words.length ? words.map(word => <VocabularyRow key={`${word.category}-${word.es}`} word={word}/>) : <div className="vocabulary-empty"><h2>Нет совпадений</h2><p>Измени запрос или выбери другую категорию.</p><button className="outline-button" onClick={() => setParams({})}>Сбросить поиск и фильтры</button></div>}</div></section></>
}
