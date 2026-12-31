import React from 'react'
import { render, screen } from '@testing-library/react'
import KnowledgeBaseEntry, {
  KnowledgeBaseMobileLink,
  knowledgeBaseEventProps,
  publicArticleSlug,
  knowledgeBaseHref,
  withKnowledgeBaseMenu
} from '../../themes/hexo/components/KnowledgeBaseEntry'
import { siteConfig } from '@/lib/config'

jest.mock('@/lib/config', () => ({ siteConfig: jest.fn() }))

beforeEach(() => {
  siteConfig.mockImplementation((key, fallback) => fallback)
})

test('appends tracked knowledge base link without modifying existing menu', () => {
  const current = [{ name: '首页', href: '/', show: true }]
  const result = withKnowledgeBaseMenu(current, 'nav_mobile')
  expect(current).toHaveLength(1)
  expect(result).toHaveLength(2)
  expect(result[1].name).toBe('AI 知识库')
  expect(new URL(result[1].href).searchParams.get('utm_content')).toBe('nav_mobile')
  expect(withKnowledgeBaseMenu(result, 'nav_mobile')).toHaveLength(2)
})

test('sidebar promotes free exploration and includes five topics', () => {
  render(<KnowledgeBaseEntry />)
  const link = screen.getByRole('link', { name: '免费探索' })
  expect(link).toHaveAttribute('href', knowledgeBaseHref('sidebar'))
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  expect(screen.getByText('免费试读 · 持续更新')).toBeInTheDocument()
  expect(screen.getAllByRole('listitem')).toHaveLength(5)
})

test('article uses its own attribution and compact presentation', () => {
  render(<KnowledgeBaseEntry placement='article_footer' />)
  expect(screen.getByRole('link', { name: '免费探索' })).toHaveAttribute(
    'href', knowledgeBaseHref('article_footer')
  )
  expect(screen.queryByRole('list')).not.toBeInTheDocument()
})

test('supports disabling the referral entry', () => {
  siteConfig.mockImplementation((key, fallback) =>
    key === 'HEXO_KNOWLEDGE_BASE_ENABLE' ? false : fallback
  )
  const menu = [{ name: '首页', href: '/', show: true }]
  expect(withKnowledgeBaseMenu(menu, 'nav_desktop')).toEqual(menu)
  const { container } = render(<KnowledgeBaseEntry />)
  expect(container).toBeEmptyDOMElement()
})

test('builds consistent placement and article attribution without query strings', () => {
  const url = new URL(knowledgeBaseHref('article_top', 'article/AI-实战'))
  expect(url.origin).toBe('https://base.koffuxu.com')
  expect(Object.fromEntries(url.searchParams)).toEqual({
    utm_source: 'koffuxu_blog',
    utm_medium: 'referral',
    utm_campaign: 'knowledge_base',
    utm_content: 'article_top',
    utm_term: 'AI-实战'
  })
  expect(knowledgeBaseEventProps('article_top', 'article/AI-实战')).toEqual({
    'data-umami-event': 'knowledge_base_click',
    'data-umami-event-placement': 'article_top',
    'data-umami-event-article': 'AI-实战'
  })
  expect(publicArticleSlug('article/abc?email=someone@example.com')).toBeUndefined()
  expect(publicArticleSlug('article/someone@example.com')).toBeUndefined()
  expect(publicArticleSlug('article/%E4%B8%AD%E6%96%87')).toBe('中文')
  expect(new URL(knowledgeBaseHref('sidebar')).searchParams.has('utm_term')).toBe(false)
})

test('does not duplicate existing entry or alter unrelated menu links', () => {
  const original = { name: 'AI资讯', href: '/category/AI资讯', show: true }
  const existing = { name: '知识库', href: 'https://base.koffuxu.com/', show: true }
  const links = withKnowledgeBaseMenu([original, existing], 'nav_desktop', 'sample')
  expect(links).toHaveLength(2)
  expect(links[0]).toBe(original)
  expect(links[1].eventProps['data-umami-event-article']).toBe('sample')
  expect(new URL(links[1].href).searchParams.get('utm_content')).toBe('nav_desktop')
})

test.each(['sidebar', 'article_top', 'article_footer'])('renders usable %s CTA with analytics', placement => {
  render(<KnowledgeBaseEntry placement={placement} articleSlug='test-article' />)
  const link = screen.getByRole('link', { name: '免费探索' })
  expect(link.getAttribute('data-umami-event-placement')).toBe(placement)
  expect(link.getAttribute('data-umami-event-article')).toBe('test-article')
  expect(link.getAttribute('rel')).toBe('noopener noreferrer')
  expect(new URL(link.href).searchParams.get('utm_term')).toBe('test-article')
})

test('renders direct mobile header entry', () => {
  render(<KnowledgeBaseMobileLink />)
  const link = screen.getByRole('link', { name: 'AI 知识库' })
  expect(link.className).toContain('xl:hidden')
  expect(link.getAttribute('data-umami-event-placement')).toBe('mobile_header')
})
