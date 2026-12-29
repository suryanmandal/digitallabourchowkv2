export interface BlogPost {
  id: string;
  postType: "story" | "post";
  title: string;
  slug: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  coverImage: string;
  excerpt: string;
  content: string;
  status: "published" | "draft";
  views?: number;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface EventBannerConfig {
  badgeText: string;
  titlePrefix: string;
  titleMain: string;
  category: string;
  imageUrl: string;
  fallbackImageUrl?: string;
  countdownTarget: string;
  location: string;
  buttonText: string;
  buttonLink: string;
  isActive: boolean;
  updatedAt?: string;
}
