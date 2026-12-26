import { render, screen } from '@testing-library/react'
import CategoryNav, { getCategoryLinks, withCategoryLinks } from '../../themes/hexo/components/CategoryNav'

jest.mock('@/components/SmartLink', () => ({
  __esModule: true,
  default: ({ children, ...props }) => <a {...props}>{children}</a>
}))

const options = [
  { name: '知行合一', count: 0 },
  { name: '周报', count: 54 },
  { name: '心情随笔', count: 4 },
  { name: 'AI资讯', count: 53 },
  { name: '干货教程', count: 28 },
  { name: '技术分享', count: 0 }
]

test('shows populated categories in editorial order and encodes category URL', () => {
  const links = getCategoryLinks(options, '干货教程')
  expect(links.map(link => link.name)).toEqual(['AI资讯', '干货教程', '心情随笔', '周报'])
  expect(links[1].href).toBe('/category/' + encodeURIComponent('干货教程'))
  expect(links[1].active).toBe(true)
  expect(getCategoryLinks([...options, { name: '新栏目', count: 1 }]).at(-1).name).toBe('新栏目')
})

test('deduplicates a Notion category menu and retains other custom navigation', () => {
  const home = { name: '首页', href: '/', show: true }
  const oldCategory = { name: 'AI资讯', href: '/category/AI资讯', show: true }
  const more = { name: '往期整理', href: '#', show: true, subMenus: [{ title: '历史归档', href: '/archive' }] }
  const input = [home, oldCategory, more]
  const result = withCategoryLinks(input, getCategoryLinks(options))
  expect(result.map(link => link.name)).toEqual(['首页', 'AI资讯', '干货教程', '心情随笔', '周报', '往期整理'])
  expect(result.at(-1)).toBe(more)
  expect(input).toHaveLength(3)
  expect(withCategoryLinks(undefined, [])).toEqual([])
})

test('mobile bar exposes all four links and identifies the selected page', () => {
  render(<CategoryNav links={getCategoryLinks(options, '周报')} />)
  expect(screen.getByRole('navigation', { name: '文章分类' })).toBeInTheDocument()
  expect(screen.getAllByRole('link')).toHaveLength(4)
  expect(screen.getByRole('link', { name: '周报' })).toHaveAttribute('aria-current', 'page')
})

test('no categories means no empty mobile row', () => {
  const { container } = render(<CategoryNav links={getCategoryLinks([])} />)
  expect(container).toBeEmptyDOMElement()
})
