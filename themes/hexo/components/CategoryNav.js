import SmartLink from '@/components/SmartLink'

// Use the live Notion categories, not a second taxonomy. Known editorial
// categories are ordered for readers; future populated categories remain visible.
const preferredOrder = ['AI资讯', '干货教程', '心情随笔', '周报']

export function getCategoryLinks(categoryOptions = [], currentCategory) {
  const names = [...new Set((categoryOptions || [])
    .filter(category => category?.name && category.count > 0)
    .map(category => category.name))]
  return [
    ...preferredOrder.filter(name => names.includes(name)),
    ...names.filter(name => !preferredOrder.includes(name))
  ].map(name => ({
    name,
    href: '/category/' + encodeURIComponent(name),
    show: true,
    active: name === currentCategory,
    categoryNav: true
  }))
}

const normalizedHref = href => {
  try {
    return decodeURIComponent(href).replace(/\/$/, '') || '/'
  } catch {
    return href
  }
}

// A custom Notion Menu may already point at a category. Replace that direct
// item rather than displaying it twice; leave unrelated menus intact.
export function withCategoryLinks(links = [], categories = []) {
  const categoryPaths = new Set(categories.map(link => normalizedHref(link.href)))
  const existing = (links || []).filter(link =>
    link && !categoryPaths.has(normalizedHref(link.href))
  )
  const home = existing.findIndex(link => link.show && link.href === '/')
  const insertAt = home < 0 ? 0 : home + 1
  return [...existing.slice(0, insertAt), ...categories, ...existing.slice(insertAt)]
}

export default function CategoryNav({ links = [] }) {
  if (!links.length) return null
  return (
    <nav
      aria-label='文章分类'
      className='xl:hidden flex w-full items-center justify-start sm:justify-center overflow-x-auto whitespace-nowrap text-sm px-3 border-t border-current/10'>
      {links.map(link => (
        <SmartLink
          key={link.href}
          href={link.href}
          aria-current={link.active ? 'page' : undefined}
          className={`menu-link flex-1 shrink-0 text-center px-3 py-2 ${link.active ? 'font-semibold border-b-2 border-indigo-500' : 'font-medium'}`}>
          {link.name}
        </SmartLink>
      ))}
    </nav>
  )
}
