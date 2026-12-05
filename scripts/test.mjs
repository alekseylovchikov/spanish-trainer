import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import ts from 'typescript'
async function load(path) {
  const source = await readFile(path, 'utf8')
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } })
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`)
}
const { searchWords } = await load('src/search.ts')
const { vocabulary } = await load('src/vocabulary.ts')
const { lessons } = await load('src/materials.ts')
for (const query of ['10000', '10 000', 'diez mil', 'десять тысяч']) {
  const results = searchWords(vocabulary, query)
  assert.ok(results.some(word => word.es === '10 000 · diez mil'), query)
}
assert.equal(searchWords(vocabulary, '10000').length, 1, 'Numeric lookup must not match 100000')
assert.deepEqual(searchWords(vocabulary, 'rápido'), searchWords(vocabulary, 'rapido'))
assert.deepEqual(searchWords(vocabulary, 'лёгкий'), searchWords(vocabulary, 'легкий'))
assert.ok(searchWords(vocabulary, '  HOLA ').length)
assert.equal(searchWords(vocabulary, 'not-a-real-word').length, 0)
assert.equal(searchWords(vocabulary, '').length, vocabulary.length)
for (const category of new Set(vocabulary.map(word => word.category))) {
  const matches = searchWords(vocabulary, '', category)
  assert.ok(matches.length && matches.every(word => word.category === category))
}
assert.equal(new Set(lessons.map(lesson => lesson.id)).size, lessons.length)
for (const lesson of lessons) {
  assert.ok(lesson.notes.length && lesson.flashcards.length && lesson.exercises.length)
  for (const exercise of lesson.exercises) assert.ok(exercise.choices?.includes(exercise.answer), exercise.prompt)
}
console.log(`Search and content checks passed: ${vocabulary.length} vocabulary entries, ${lessons.length} lessons.`)
