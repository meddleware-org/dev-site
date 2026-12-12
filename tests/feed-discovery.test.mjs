// The platform's updates feed is advertised from this page's head (feed autodiscovery, FU-0188): the same three forms the content hub serves, each as a
// `<link rel="alternate">` with its media type, so a reader or a browser finds the feed from any page of the site.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// The source that holds the head: the page itself or, for a VitePress site, its configuration.
const source = readFileSync('docs/.vitepress/config.ts', 'utf8')

describe('feed autodiscovery in the head', () => {
  it.each([
    ['application/rss+xml', 'https://feeds.meddleware.dev/public/v1/feed.xml'],
    ['application/feed+json', 'https://feeds.meddleware.dev/public/v1/feed.json'],
    ['application/atom+xml', 'https://feeds.meddleware.dev/public/v1/feed.atom'],
  ])('offers %s', (type, href) => {
    expect(source).toContain(type)
    expect(source).toContain(href)
  })
})
