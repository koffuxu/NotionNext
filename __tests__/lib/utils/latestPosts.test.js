import { getLatestPostsByPublishDate } from '@/lib/utils/latestPosts'

const post = (id, published, edited, extra = {}) => ({
  id,
  type: 'Post',
  status: 'Published',
  publishDate: published,
  lastEditedDate: edited,
  ...extra
})

describe('最新发布', () => {
  it('sorts by original publication, not a recent batch edit', () => {
    const pages = [
      post('old', Date.parse('2023-05-19'), '2026-12-24'),
      post('new', Date.parse('2026-12-26'), '2026-12-26'),
      post('current', Date.parse('2026-12-23'), '2026-12-23')
    ]
    const results = getLatestPostsByPublishDate({ allPages: pages, latestPostCount: 2 })
    expect(results.map(p => p.id)).toEqual(['new', 'current'])
    expect(pages.map(p => p.id)).toEqual(['old', 'new', 'current'])
  })

  it('only includes published posts, preserving stable order for equal days', () => {
    const pages = [
      post('a', '2026-12-24', '2026-12-24'),
      post('b', '2026-12-24', '2026-12-27'),
      post('hidden', '2026-12-27', '2026-12-27', { status: 'Invisible' }),
      post('draft', '2026-12-27', '2026-12-27', { status: 'Draft' }),
      post('page', '2026-12-27', '2026-12-27', { type: 'Page' }),
      post('invalid', 'invalid', '2026-12-27'),
      post('missing', null, '2026-12-27')
    ]
    expect(getLatestPostsByPublishDate({ allPages: pages, latestPostCount: 6 }).map(p => p.id))
      .toEqual(['a', 'b', 'invalid', 'missing'])
  })

  it('returns an empty list without site data', () => {
    expect(getLatestPostsByPublishDate({ allPages: null, latestPostCount: 6 })).toEqual([])
  })
})
