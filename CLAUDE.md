# koffuxu.com 个人博客项目

## 项目概览

koffuxu.com 是基于 [NotionNext](https://github.com/tangly1024/NotionNext) 框架搭建的个人博客，以 Notion 数据库作为 CMS，部署在 Vercel 上。

- **博客地址**：https://koffuxu.com
- **框架版本**：NotionNext 4.9.5.2
- **主题**：hexo
- **部署平台**：Vercel（项目名 `notion-next`，账号 `koffuxu`）

## 仓库信息

- **工作目录**：当前仓库根目录（`NotionNext/`）
- **远端**：`git@github.com:koffuxu/NotionNext.git`
- **工作分支**：`blog`（所有改动在此分支进行，不要动 main）
- 推送后 Vercel 自动触发重新部署

## 关键配置文件

| 文件 | 作用 |
|------|------|
| `blog.config.js` | 顶层配置：THEME、CUSTOM_MENU、LINK 等 |
| `conf/post.config.js` | POSTS_SORT_BY、POSTS_PER_PAGE、POST_URL_PREFIX |
| `conf/notion.config.js` | Notion 字段名映射（type_post/page/menu 等） |
| `lib/db/SiteDataApi.js` | 数据获取与过滤逻辑（slug 必填检查在此） |
| `themes/hexo/components/SideRight.js` | 右侧栏组件顺序（硬编码，需直接改 JSX） |
| `themes/hexo/components/MenuListTop.js` | 顶部导航逻辑（CUSTOM_MENU 覆盖 Page 菜单） |
| `lib/db/notion/getNotionAPI.js` | Notion API 客户端配置（notion-client 7.x 需在 `ofetchOptions` 设置浏览器 UA 避免 Cloudflare 403） |

## Vercel 环境变量（已配置）

```
NEXT_PUBLIC_THEME            = hexo
NEXT_PUBLIC_POST_SORT_BY     = date
NEXT_REVALIDATE_SECOND       = 60
```

**注意**：THEME 通过 webpack alias 在构建阶段确定，修改后必须在 Vercel 重新部署时取消勾选 "Use existing Build Cache"，否则新主题不生效。

## Notion 数据库

- **博客数据库 ID**：通过 Vercel 环境变量 `NOTION_PAGE_ID` 配置（公开仓库严禁写入真实 ID）
- **知识库 ID**：维护在本地内容同步脚本配置中（不入公开仓库）

### 字段设计规则

| 字段 | 类型 | 说明 |
|------|------|------|
| title | Title | 必填，页面标题 |
| type | Select | 必填，见下方类型说明 |
| status | Select | 必填：Published / Invisible / 空（草稿） |
| slug | Text | Post 类型必填；缺失则文章被完全过滤掉 |
| summary | Text | 列表卡片摘要，建议填写 |
| date | Date | 发布日期；不填则用创建时间 |
| tags | Multi-select | 文章标签 |
| category | Select | 文章分类 |
| icon | Text | 仅 Menu/SubMenu 有效，填 Font Awesome 类名 |

### type 字段取值

- **Post**：博客文章，显示在首页列表，URL = `article/<slug>`
- **Page**：独立页面，URL = `/<slug>`；启用 CUSTOM_MENU 后不自动出现在导航
- **Menu**：导航栏菜单项，slug 填跳转 URL（`#` 表示父菜单不跳转）
- **SubMenu**：子菜单，在 Notion 视图中紧跟 Menu 行之后
- **Notice**：全站公告横幅，只取第一条 Published 记录

### 重要约束

- `SiteDataApi.js:405` 过滤逻辑：`post?.slug && (post?.status === 'Invisible' || post?.status === 'Published')`
  - **没有 slug 的 Post 文章会被完全过滤，不出现在任何位置**
- Post 的 slug 会自动加前缀：`article/<slug>`（由 `POST_URL_PREFIX` 控制）
- `CUSTOM_MENU = true`（当前默认），Page 类型不会出现在导航，需配合 Menu 条目使用
- icon 字段只支持 Font Awesome 类名（如 `fas fa-home`），不支持 emoji

## 常用操作

### 添加新文章
1. 在 Notion 博客数据库新建记录
2. 填写 title、type=Post、status=Published、slug（英文短横线格式）、summary、date、tags
3. 等待 Vercel ISR 刷新（60 秒后访问会触发后台更新，最多等 2 次请求）

### 添加导航菜单
在 Notion 数据库中按显示顺序排列 Menu/SubMenu 记录，顺序即导航顺序。

### 部署代码改动
```bash
git add <文件>
git commit -m "描述"
git push origin blog
# Vercel 自动检测 push 并重新部署
```

### 强制清缓存重新部署
Vercel Dashboard → 项目 → Deployments → Redeploy → **取消勾选 "Use existing Build Cache"**

## 相关工具

- **内容上传脚本**：独立维护于本地内容生产脚本仓库（代码开发不依赖该目录）
- **博客内置路由**：`/archive`、`/search`、`/category`、`/tag`、`/tag/<名称>`、`/rss/feed.xml`

## 已知问题与注意事项

- 右侧栏“最新发布”按原始发布日期（Notion date，缺失时回退创建时间）降序，显示发布日期；编辑、迁移属性不改变其顺序。
- ISR 日志中 `vercelCache: "STALE"` 是正常现象，不代表数据未更新
- 侧边栏组件顺序在 `SideRight.js` 中硬编码，只能改代码
- 不蒜子访问统计会设置第三方 Cookie，导致 Lighthouse Best Practices 扣分，可替换为 Umami
- 文章页暂无 JSON-LD 结构化数据（`BlogPosting`），Rich Snippet 未启用
