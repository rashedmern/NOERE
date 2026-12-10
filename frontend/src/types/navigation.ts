export interface NavSubItem {
  label: string;
  href: string;
  description: string;
  tag?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export interface FragranceQuickItem {
  id: string;
  name: string;
  concentration: string;
  notes: string;
  price: number;
  volume: string;
  href: string;
}
