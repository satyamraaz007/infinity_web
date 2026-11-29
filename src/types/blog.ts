export interface BlogAuthor {
    name: string;
    role: string;
    avatar: string;
    bio: string;
}

export interface BlogTableOfContentItem {
    id: string;
    title: string;
}

export interface BlogCallout {
    type: 'info' | 'alert' | 'standard';
    title: string;
    text: string;
}

export interface BlogSpecsTable {
    caption: string;
    headers: string[];
    rows: string[][];
}

export interface BlogNestedLink {
    text: string;
    url: string;
    badge?: string;
    description?: string;
}

export interface BlogImage {
    url: string;
    caption: string;
    credit?: string;
}

export interface BlogContentSection {
    id: string;
    heading: string;
    subheading?: string;
    paragraphs?: string[];
    image?: BlogImage;
    callout?: BlogCallout;
    specsTable?: BlogSpecsTable;
    bulletPoints?: string[];
    nestedLinks?: BlogNestedLink[];
}

export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    tagline: string;
    excerpt: string;
    coverImage: string;
    category: string;
    publishedAt: string;
    readTime: string;
    author: BlogAuthor;
    tags: string[];
    featured?: boolean;
    tableOfContents: BlogTableOfContentItem[];
    sections: BlogContentSection[];
    relatedArticleSlugs: string[];
}
