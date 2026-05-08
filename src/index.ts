import { writeFile, mkdir } from 'fs/promises';
import { format } from 'date-fns';
import { join } from 'path';
import { fetchAllFeeds } from './fetcher.js';
import { generateMarkdown } from './formatter.js';

async function main() {
  try {
    console.log('=== AI新闻聚合工具 ===\n');

    // 抓取所有文章
    const articles = await fetchAllFeeds();

    if (articles.length === 0) {
      console.log('未找到最近24小时的文章');
      return;
    }

    // 生成Markdown
    const markdown = generateMarkdown(articles);

    // 确保output目录存在
    await mkdir('output', { recursive: true });

    // 写入文件
    const filename = `ai-news-${format(new Date(), 'yyyy-MM-dd')}.md`;
    const filepath = join('output', filename);
    await writeFile(filepath, markdown, 'utf-8');

    console.log(`✓ 日报已生成: ${filepath}`);
  } catch (error) {
    console.error('执行失败:', error);
    process.exit(1);
  }
}

main();
