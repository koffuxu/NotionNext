import { render, screen } from '@testing-library/react'
import KnowledgeBaseEntry, {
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

test('sidebar states prelaunch access requirement and includes five topics', () => {
  render(<KnowledgeBaseEntry />)
  const link = screen.getByRole('link', { name: '进入知识库' })
  expect(link).toHaveAttribute('href', knowledgeBaseHref('sidebar'))
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  expect(screen.getByText('测试期间需访问授权')).toBeInTheDocument()
  expect(screen.getAllByRole('listitem')).toHaveLength(5)
})

test('article uses its own attribution and compact presentation', () => {
  render(<KnowledgeBaseEntry placement='article_footer' />)
  expect(screen.getByRole('link', { name: '进入知识库' })).toHaveAttribute(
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
