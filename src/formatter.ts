import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import type { Article } from './types.js';

export function generateMarkdown(articles: Article[]): string {
  const today = format(new Date(), 'yyyy-MM-dd');

  // 统计信息
  const sources = new Set(articles.map(a => a.source));
  const totalCount = articles.length;
  const sourceCount = sources.size;

  // 按来源分组
  const articlesBySource = new Map<string, Article[]>();
  articles.forEach(article => {
    if (!articlesBySource.has(article.source)) {
      articlesBySource.set(article.source, []);
    }
    articlesBySource.get(article.source)!.push(article);
  });

  // 生成Markdown
  let markdown = `# AI新闻日报 - ${today}\n\n`;
  markdown += `> 共收录 ${totalCount} 篇文章,来自 ${sourceCount} 个源\n\n`;
  markdown += `---\n\n`;

  // 按来源输出文章
  articlesBySource.forEach((sourceArticles, sourceName) => {
    markdown += `## ${sourceName} (${sourceArticles.length}篇)\n\n`;

    sourceArticles.forEach(article => {
      markdown += `### [${article.title}](${article.link})\n\n`;
      markdown += `**发布时间**: ${format(article.pubDate, 'yyyy-MM-dd HH:mm')}\n\n`;
      markdown += `**摘要**: ${article.summary}\n\n`;
      markdown += `---\n\n`;
    });
  });

  return markdown;
}
