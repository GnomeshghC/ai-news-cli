import Parser from 'rss-parser';
import { subHours, isAfter } from 'date-fns';
import type { Article, RSSSource, FetchResult } from './types.js';

const parser = new Parser();

const RSS_SOURCES: RSSSource[] = [
  {
    name: 'TechCrunch AI',
    url: 'https://techcrunch.com/category/artificial-intelligence/feed/',
  },
  {
    name: 'The Verge AI',
    url: 'https://www.theverge.com/rss/ai-artificial-intelligence/index.xml',
  },
  {
    name: 'Hacker News',
    url: 'https://hnrss.org/newest?q=AI&count=30',
  },
];

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

function extractSummary(description: string | undefined): string {
  if (!description) return '暂无摘要';

  const cleaned = stripHtml(description);
  return cleaned.length > 100 ? cleaned.slice(0, 100) + '...' : cleaned;
}

async function fetchRSSFeed(source: RSSSource): Promise<FetchResult> {
  try {
    console.log(`正在抓取: ${source.name}...`);
    const feed = await parser.parseURL(source.url);

    const cutoffTime = subHours(new Date(), 24);

    const articles: Article[] = feed.items
      .filter(item => {
        if (!item.pubDate) return false;
        const pubDate = new Date(item.pubDate);
        return isAfter(pubDate, cutoffTime);
      })
      .map(item => ({
        title: item.title || '无标题',
        link: item.link || '',
        pubDate: new Date(item.pubDate!),
        source: source.name,
        summary: extractSummary(item.contentSnippet || item.content || item.description),
      }));

    console.log(`✓ ${source.name}: 获取到 ${articles.length} 篇文章`);
    return { source: source.name, articles };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    console.error(`✗ ${source.name}: 抓取失败 - ${errorMsg}`);
    return { source: source.name, articles: [], error: errorMsg };
  }
}

export async function fetchAllFeeds(): Promise<Article[]> {
  console.log('开始抓取RSS源...\n');

  const results = await Promise.allSettled(
    RSS_SOURCES.map(source => fetchRSSFeed(source))
  );

  const allArticles: Article[] = [];

  results.forEach(result => {
    if (result.status === 'fulfilled') {
      allArticles.push(...result.value.articles);
    }
  });

  // 按发布时间倒序排列
  allArticles.sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  // 根据链接去重
  const uniqueArticles = Array.from(
    new Map(allArticles.map(article => [article.link, article])).values()
  );

  console.log(`\n共收录 ${uniqueArticles.length} 篇文章\n`);

  return uniqueArticles;
}
