# AI新闻聚合CLI工具

一个基于TypeScript的命令行工具，自动从多个RSS源抓取AI相关新闻，生成Markdown格式的日报。

## 功能特性

- 📰 从多个权威科技媒体抓取AI新闻
- ⏰ 自动过滤最近24小时内的文章
- 📝 提取标题、链接、发布时间和摘要
- 🔄 按时间倒序排列，自动去重
- 📊 生成包含统计信息的Markdown日报
- 🚀 使用tsx直接运行，无需编译

## 新闻源

- **TechCrunch AI**: 科技创投领域的AI新闻
- **The Verge AI**: 科技媒体的AI报道
- **Hacker News**: 技术社区热门AI讨论

## 安装

```bash
# 克隆仓库
git clone https://github.com/GnomeshghC/ai-news-cli.git
cd ai-news-cli

# 安装依赖
npm install
```

## 使用方法

```bash
# 运行工具
npm start
```

运行后会在 `output/` 目录下生成当天的日报文件，格式为 `ai-news-YYYY-MM-DD.md`。

## 输出示例

```markdown
# AI新闻日报 - 2026-05-08

> 共收录 22 篇文章,来自 2 个源

---

## TechCrunch AI (15篇)

### [OpenAI launches new voice intelligence features in its API](https://techcrunch.com/...)

**发布时间**: 2026-05-08 06:24

**摘要**: The new features could be handy for customer service systems...

---
```

## 项目结构

```
ai-news-cli/
├── src/
│   ├── index.ts          # 主入口
│   ├── fetcher.ts        # RSS抓取逻辑
│   ├── formatter.ts      # Markdown格式化
│   └── types.ts          # TypeScript类型定义
├── output/               # 日报输出目录
├── package.json
└── tsconfig.json
```

## 技术栈

- **TypeScript**: 类型安全的开发体验
- **rss-parser**: RSS/Atom feed解析
- **date-fns**: 日期处理和格式化
- **tsx**: 直接运行TypeScript

## 依赖

```json
{
  "dependencies": {
    "rss-parser": "^3.13.0",
    "date-fns": "^3.6.0"
  },
  "devDependencies": {
    "@types/node": "^20.12.7",
    "tsx": "^4.7.2",
    "typescript": "^5.4.5"
  }
}
```

## 自定义配置

如需添加或修改RSS源，编辑 `src/fetcher.ts` 中的 `RSS_SOURCES` 数组：

```typescript
const RSS_SOURCES: RSSSource[] = [
  {
    name: '你的新闻源名称',
    url: 'https://example.com/feed.xml',
  },
  // ...
];
```

## 许可证

MIT

## 贡献

欢迎提交 Issue 和 Pull Request！
