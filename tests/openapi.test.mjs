// The OpenAPI description of the read indexer (docs/public/openapi/sui-indexer.json) agrees with the prose it summarises (docs/sui/indexer.md):
// every route of the routes table is a path, every path is in the table, and the description is the OpenAPI version the site claims.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// The description and the prose.
const spec = JSON.parse(readFileSync('docs/public/openapi/sui-indexer.json', 'utf8'))
const prose = readFileSync('docs/sui/indexer.md', 'utf8')

// The routes of the table in the prose: the first code span of each row under "## Routes", without its query string.
const section = prose.split('## Routes')[1].split('\n## ')[0]
const routes = [...section.matchAll(/^\| `([^`?]+)/gm)].map((m) => m[1])

describe('the indexer OpenAPI description', () => {
  it('is OpenAPI 3.1 and names the indexer host', () => {
    expect(spec.openapi).toBe('3.1.0')
    expect(spec.servers[0].url).toBe('https://sui-indexer.meddleware.dev')
  })

  it('has exactly the routes of the prose table', () => {
    expect(routes.length).toBeGreaterThan(4)
    expect(Object.keys(spec.paths).sort()).toEqual([...routes].sort())
  })

  it('gives every operation an id and a summary, and uses only components that exist', () => {
    const ids = []
    for (const item of Object.values(spec.paths)) {
      for (const op of Object.values(item)) {
        expect(op.summary).toBeTruthy()
        ids.push(op.operationId)
      }
    }
    expect(new Set(ids).size).toBe(ids.length)
    for (const ref of JSON.stringify(spec).matchAll(/#\/components\/schemas\/(\w+)/g)) expect(spec.components.schemas[ref[1]], ref[1]).toBeDefined()
  })
})
