import { siteConfig } from '@/lib/config'
import CONFIG from '../config'

const BASE = 'https://base.koffuxu.com/'

// Only attribute the public article slug, never page query strings or user data.
export function publicArticleSlug(value) {
  if (typeof value !== 'string') return undefined
  const slug = value.replace(/^\/?article\//, '')
  let decoded
  try {
    decoded = decodeURIComponent(slug)
  } catch {
    return undefined
  }
  if (decoded.length > 200 || !/^[\p{L}\p{N}\p{M}._-]+$/u.test(decoded)) {
    return undefined
  }
  return decoded
}

export function knowledgeBaseHref(placement, articleSlug) {
  const params = new URLSearchParams({
    utm_source: 'koffuxu_blog',
    utm_medium: 'referral',
    utm_campaign: 'knowledge_base',
    utm_content: placement
  })
  const slug = publicArticleSlug(articleSlug)
  if (slug) params.set('utm_term', slug)
  return BASE + '?' + params.toString()
}

export function knowledgeBaseEventProps(placement, articleSlug) {
  return {
    'data-umami-event': 'knowledge_base_click',
    'data-umami-event-placement': placement,
    'data-umami-event-article': publicArticleSlug(articleSlug) || ''
  }
}

export function withKnowledgeBaseMenu(links, placement, articleSlug) {
  const existing = links || []
  if (!siteConfig('HEXO_KNOWLEDGE_BASE_ENABLE', true, CONFIG)) return existing
  const linkProps = {
    href: knowledgeBaseHref(placement, articleSlug),
    target: '_blank',
    knowledgeBase: true,
    eventProps: knowledgeBaseEventProps(placement, articleSlug)
  }
  const isKnowledgeBase = link =>
    link?.show &&
    typeof link.href === 'string' &&
    /^https:\/\/base\.koffuxu\.com(?:[/?#]|$)/i.test(link.href)

  if (existing.some(isKnowledgeBase)) {
    return existing.map(link =>
      isKnowledgeBase(link) ? { ...link, ...linkProps } : link
    )
  }
  return [
    ...existing,
    {
      name: 'AI 知识库',
      icon: 'fas fa-book-open',
      show: true,
      ...linkProps
    }
  ]
}

const topics = [
  'AI 编程与开发',
  'Agent 与自动化',
  'AI 生图与视频',
  '自媒体运营与变现',
  '数字基建与环境'
]

export function KnowledgeBaseMobileLink({ articleSlug }) {
  if (!siteConfig('HEXO_KNOWLEDGE_BASE_ENABLE', true, CONFIG)) return null
  const placement = 'mobile_header'
  return (
    <a
      href={knowledgeBaseHref(placement, articleSlug)}
      {...knowledgeBaseEventProps(placement, articleSlug)}
      target='_blank'
      rel='noopener noreferrer'
      className='xl:hidden shrink-0 inline-flex items-center rounded-md bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'>
      <i className='fas fa-book-open mr-1' aria-hidden='true' />
      AI 知识库
    </a>
  )
}

export default function KnowledgeBaseEntry({ placement = 'sidebar', articleSlug }) {
  if (!siteConfig('HEXO_KNOWLEDGE_BASE_ENABLE', true, CONFIG)) return null
  const footer = placement === 'article_footer'
  const inline = placement === 'article_top'
  const linkProps = {
    href: knowledgeBaseHref(placement, articleSlug),
    ...knowledgeBaseEventProps(placement, articleSlug),
    target: '_blank',
    rel: 'noopener noreferrer'
  }

  if (inline) {
    return (
      <aside
        aria-label='可夫 AI 知识库'
        className='mx-5 my-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-2 text-sm dark:border-indigo-900 dark:bg-gray-900 dark:text-gray-200'>
        <div className='leading-6'>
          <span className='font-medium text-indigo-700 dark:text-indigo-300'>
            <i className='fas fa-book-open mr-1.5' aria-hidden='true' />
            AI 实战知识库
          </span>
          <span className='ml-2 text-gray-600 dark:text-gray-300'>
            实操教程 · 可复用工作流 · 真实案例
          </span>
        </div>
        <a
          {...linkProps}
          className='shrink-0 font-medium text-indigo-700 hover:underline dark:text-indigo-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600'>
          免费探索 <span aria-hidden='true'>→</span>
        </a>
      </aside>
    )
  }

  return (
    <aside
      aria-label='可夫 AI 知识库'
      className={`rounded-xl border border-indigo-100 dark:border-indigo-900 bg-indigo-50 dark:bg-gray-900 px-5 py-5 text-gray-800 dark:text-gray-200 ${footer ? 'mx-5 mt-6 mb-4' : ''}`}>
      <div className='flex items-center flex-wrap gap-2'>
        <span className='text-xs font-medium text-indigo-700 dark:text-indigo-300'>
          <i className='fas fa-book-open mr-1' aria-hidden='true' />
          AI 实战知识库
        </span>
      </div>
      <h2 className='mt-2 text-lg font-semibold'>可夫 AI 知识库</h2>
      <p className='mt-2 text-sm leading-6'>
        把 AI 用到实际工作中：系统实操教程、真实案例、可复用的 Agent 工作流与技能。
      </p>
      {!footer && (
        <ul className='mt-3 flex flex-wrap gap-1.5' aria-label='知识库主题'>
          {topics.map(topic => (
            <li key={topic} className='rounded-md bg-white dark:bg-gray-800 px-2 py-1 text-xs'>
              {topic}
            </li>
          ))}
        </ul>
      )}
      <div className='mt-4 flex flex-wrap items-center gap-2'>
        <a
          {...linkProps}
          className='inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'>
          免费探索 <span className='ml-2' aria-hidden='true'>→</span>
        </a>
        <span className='text-xs text-gray-600 dark:text-gray-400'>免费试读 · 持续更新</span>
      </div>
    </aside>
  )
}
