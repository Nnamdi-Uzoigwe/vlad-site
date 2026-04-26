export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  tag: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}