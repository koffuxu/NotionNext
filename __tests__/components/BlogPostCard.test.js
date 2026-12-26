import { render, screen } from '@testing-library/react'
import BlogPostCard from '../../themes/hexo/components/BlogPostCard'

jest.mock('@/lib/config', () => ({
  siteConfig: (key, fallback, config) => config?.[key] ?? fallback
}))
jest.mock('@/components/LazyImage', () => ({
  __esModule: true,
  default: () => null
}))
jest.mock('@/components/SmartLink', () => ({
  __esModule: true,
  default: ({ children, href }) => <a href={href}>{children}</a>
}))
jest.mock('../../themes/hexo/components/BlogPostCardInfo', () => ({
  BlogPostCardInfo: ({ post }) => <h2>{post.title}</h2>
}))

test('list card is visible immediately without a scroll reveal trigger', () => {
  const { container } = render(<BlogPostCard post={{ id: '1', title: '第一篇文章', href: '/article/first' }} />)
  expect(screen.getByRole('heading', { name: '第一篇文章' })).toBeVisible()
  expect(container.querySelector('#blog-post-card')).not.toHaveAttribute('data-aos')
})
