import { localDemos } from '../src/local-demos.js'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { demoHref, projects } from '../src/projects.js'

test('status público é sustentado por links e os arquivos de captura existem', () => {
  assert.equal(new Set(projects.map(project => project.name)).size, projects.length)
  for (const project of projects) {
    assert.equal(project.status === 'Publicado', Boolean(project.demo))
    if (project.demo) assert.equal(new URL(project.demo).protocol, 'https:')
    if (project.repository) assert.equal(new URL(project.repository).hostname, 'github.com')
    assert.ok(existsSync(new URL('../public' + project.screenshot, import.meta.url)))
    assert.ok(project.width > 0 && project.height > 0 && project.imageDescription)
  }
})

test('FinTrack abre a vitrine e o DevOps Monitor aparece apenas com código', () => {
  assert.deepEqual(projects.map(project => project.name), [
    'FinTrack', 'HelpDesk Pro', 'TaskManager', 'StockControl', 'DevOps Monitor',
  ])
  assert.equal(projects[4].demo, undefined)
  assert.ok(projects[4].repository)
})
test('prévia local abre as vitrines atualizadas e o build público exclui endereços locais', () => {
  assert.equal(demoHref(projects[0], localDemos.FinTrack), 'http://localhost:5174/demo')
  assert.equal(demoHref(projects[0]), projects[0].demo + '/login')
  assert.equal(demoHref(projects[4], localDemos['DevOps Monitor']), 'http://localhost:5179/demo')
  assert.equal(demoHref(projects[4]), undefined)
})
