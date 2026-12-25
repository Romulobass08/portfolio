import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { projects } from '../src/projects.js'

test('status público é sustentado por links e os arquivos de captura existem', () => {
  assert.equal(new Set(projects.map(project => project.name)).size, projects.length)
  for (const project of projects) {
    assert.equal(project.status === 'Publicado', Boolean(project.demo))
    if (project.demo) assert.equal(new URL(project.demo).protocol, 'https:')
    if (project.repository) assert.equal(new URL(project.repository).hostname, 'github.com')
    if (project.screenshot) assert.ok(existsSync(new URL('../public' + project.screenshot, import.meta.url)))
  }
})
