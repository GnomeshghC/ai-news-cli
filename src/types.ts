export interface Article {
  title: string;
  link: string;
  pubDate: Date;
  source: string;
  summary: string;
}

export interface RSSSource {
  name: string;
  url: string;
}

export interface FetchResult {
  source: string;
  articles: Article[];
  error?: string;
}
