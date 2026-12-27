/**
 * 最新发布只按原始发布日排序。publishDate 已在 Notion 属性转换时
 * 由 date.start_date 计算，未填写时使用页面创建时间。
 * 编辑时间不能作为发布日期的替代依据。
 */
function getPublishTime(post) {
  const date = post?.publishDate
  if (date == null || date === '') return -Infinity
  const time = new Date(date).getTime()
  return Number.isFinite(time) ? time : -Infinity
}

export function getLatestPostsByPublishDate({ allPages, latestPostCount }) {
  return (Array.isArray(allPages) ? allPages : [])
    .filter(page => page?.type === 'Post' && page.status === 'Published')
    .sort((a, b) => {
      const timeA = getPublishTime(a)
      const timeB = getPublishTime(b)
      return timeA === timeB ? 0 : timeA > timeB ? -1 : 1
    })
    .slice(0, latestPostCount)
}
