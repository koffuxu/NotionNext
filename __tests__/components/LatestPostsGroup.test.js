import { render, screen } from '@testing-library/react'
import LatestPostsGroup from '../../themes/hexo/components/LatestPostsGroup'

jest.mock('next/router', () => ({ useRouter: () => ({ asPath: '/' }) }))
jest.mock('@/lib/global', () => ({ useGlobal: () => ({ locale: { COMMON: { LATEST_POSTS: '最新发布' } } }) }))
jest.mock('@/components/LazyImage', () => ({ __esModule: true, default: () => null }))
jest.mock('@/components/SmartLink', () => ({
  __esModule: true,
  default: ({ children, href }) => <a href={href}>{children}</a>
}))

test('latest publication displays publishDay instead of lastEditedDay', () => {
  render(<LatestPostsGroup latestPosts={[
    { id: 'old', title: '旧教程', href: '/article/old', publishDay: '2023-05-19', lastEditedDay: '2026-12-24' }
  ]} />)
  expect(screen.getByText('2023-05-19')).toBeVisible()
  expect(screen.queryByText('2026-12-24')).not.toBeInTheDocument()
})
