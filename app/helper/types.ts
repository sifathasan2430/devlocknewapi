export type ArticleCategory = 
  | "business"
  | "sports"
  | "technology"
  | "health"
  | "entertainment"
  | "science"
  | string; 

export type ArticleLanguage = "english" | string;

export type ArticleCountry = string;

export interface Article {
  article_id: string;
  link: string;
  title: string;
  description: string;
  content: string;
  keywords: string[];
  creator: string[] | null;
  language: ArticleLanguage;
  country: ArticleCountry[];
  category: ArticleCategory[];
  datatype: "news" | string;
  pubDate: string;       // ISO date string
  pubDateTZ: string;     // e.g., "UTC"
  fetched_at: string;    // ISO date string
  image_url: string | null;
  video_url: string | null;
  source_id: string;
  source_name: string;
  source_priority: number;
  source_url: string;
  source_icon: string;
  sentiment?: string;        // optional (paid plan)
  sentiment_stats?: string;  // optional
  ai_tag?: string;
  ai_region?: string;
  ai_org?: string;
  ai_summary?: string;
  duplicate: boolean;
}
export interface FilterState {
  dateRange: { from: Date | undefined; to: Date | undefined };
  author: string;
  language: string;
  country: string;
  categories: string[];
  contentType: string;
}
export interface ApiArticleProps {
status:"success" |"pending" |"reject",
results:Article[]
}