import { siteConfig } from '@/lib/config'
import CONFIG from '../config'

const BASE = 'https://base.koffuxu.com/'

export const knowledgeBaseHref = placement =>
  BASE + '?' + new URLSearchParams({
    utm_source: 'koffuxu_blog',
    utm_medium: 'referral',
    utm_campaign: 'knowledge_base',
    utm_content: placement
  }).toString()

export function withKnowledgeBaseMenu(links, placement) {
  const existing = links || []
  if (!siteConfig('HEXO_KNOWLEDGE_BASE_ENABLE', true, CONFIG)) return existing
  if (existing.some(link => link?.show && typeof link.href === 'string' &&
    /^https:\/\/base\.koffuxu\.com(?:[/?#]|$)/i.test(link.href))) return existing
  return [...existing, {
    name: 'AI 知识库',
    icon: 'fas fa-book-open',
    href: knowledgeBaseHref(placement),
    target: '_blank',
    show: true
  }]
}

const topics = [
  'AI 编程与开发',
  'Agent 与自动化',
  'AI 生图与视频',
  '自媒体运营与变现',
  '数字基建与环境'
]

export default function KnowledgeBaseEntry({ placement = 'sidebar' }) {
  if (!siteConfig('HEXO_KNOWLEDGE_BASE_ENABLE', true, CONFIG)) return null
  const prelaunch = siteConfig('HEXO_KNOWLEDGE_BASE_PRELAUNCH', true, CONFIG)
  const footer = placement === 'article_footer'
  return (
    <aside
      aria-label='可夫 AI 知识库'
      className={`rounded-xl border border-indigo-100 dark:border-indigo-900 bg-indigo-50 dark:bg-gray-900 px-5 py-5 text-gray-800 dark:text-gray-200 ${footer ? 'mx-5 mt-6 mb-4' : ''}`}>
      <div className='flex items-center flex-wrap gap-2'>
        <span className='text-xs font-medium text-indigo-700 dark:text-indigo-300'>
          <i className='fas fa-book-open mr-1' aria-hidden='true' />
          AI 实战知识库
        </span>
        {prelaunch && (
          <span className='text-xs text-gray-500 dark:text-gray-400'>预上线</span>
        )}
      </div>
      <h2 className='mt-2 text-lg font-semibold'>可夫 AI 知识库</h2>
      <p className='mt-2 text-sm leading-6'>
        从 AI 工具使用到 Agent 自动化，持续沉淀实操教程、真实案例与可复用工作流。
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
          href={knowledgeBaseHref(placement)}
          target='_blank'
          rel='noopener noreferrer'
          className='inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'>
          {prelaunch ? '进入知识库' : '免费探索'} <span className='ml-2' aria-hidden='true'>→</span>
        </a>
        {prelaunch && <span className='text-xs text-gray-500 dark:text-gray-400'>测试期间需访问授权</span>}
      </div>
    </aside>
  )
}
