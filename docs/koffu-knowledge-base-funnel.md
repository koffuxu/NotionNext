# 可夫博客 → AI 知识库引流

## 2026-12-31：入口可见性与归因

- 首页文章列表、分类导航不变；桌面首页侧栏知识库卡片优先显示。
- 窄屏导航新增始终可见的知识库按钮，不必打开抽屉；文章正文前增设轻量试读入口，保留正文末尾知识库卡片。
- 所有入口均导向 `https://base.koffuxu.com/`；文案突出实操教程、真实案例、可复用 Agent 工作流与免费试读，不保证付费功能状态。
- Umami：事件名 `knowledge_base_click`，属性 `placement` 记录入口，`article` 记录公开文章 slug（非文章页为空）。不收集账号、邮箱或当前 URL 查询字符串。
- UTM：source=`koffuxu_blog`，medium=`referral`，campaign=`knowledge_base`，content 为入口；term 可选，为公开 slug（去除 article/ 前缀、解码并验证字母数字等安全字符，最长 200 字符）。

入口枚举：`nav_desktop`（桌面导航）、`nav_mobile`（移动抽屉）、`mobile_header`（窄屏直接按钮）、`sidebar`（首页侧栏）、`article_top`（正文前）、`article_footer`（文末）。

### 本地验证

- 10 个引流组件/归因回归测试通过；相关文件 lint 无新增错误（既有 React Hook warnings）。
- 生产构建通过类型检查和 webpack 编译；默认公共 Notion 模板静态生成网络慢而主动停止，未声称完成整站构建。
- Chromium 对实际组件 + 本次编译 CSS 的独立样板进行 320/390/768/1024/1440px 验证，无横向溢出。真实业务页面仍需在有正式 Notion 环境配置的预览中验收，Umami 实际入站统计亦需后续验证。
- 尚未改变生产支付或部署；仅在本地 blog 分支开发。
