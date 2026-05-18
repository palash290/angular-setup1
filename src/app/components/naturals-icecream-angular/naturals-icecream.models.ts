export type NaturalsPage = 'home' | 'about' | 'menu' | 'gallery' | 'reviews' | 'contact';

export interface MenuItem {
  id: number;
  emoji: string;
  name: string;
  cat: string;
  price: string;
  desc: string;
  badge?: string;
  bg?: string;
}

export interface CartItem {
  emoji: string;
  name: string;
  price: string;
  qty: number;
}

export interface ReviewItem {
  name: string;
  loc: string;
  stars: number;
  text: string;
  color: string;
  initial: string;
}

export interface GalleryItem {
  emoji: string;
  label: string;
  h: number;
}

export interface SeasonalItem {
  emoji: string;
  name: string;
  price: string;
  tag: string;
  gradient: string;
}
