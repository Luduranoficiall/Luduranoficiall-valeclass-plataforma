export type AdCategory =
  | "Compra e Venda"
  | "Veículos"
  | "Imóveis"
  | "Serviços"
  | "Empregos";

export type SortOption = "featured" | "recent" | "price_asc" | "price_desc";

export type CheckoutMethod = "PIX" | "Cartão" | "Boleto";

export interface AdItem {
  id: number;
  title: string;
  price: number;
  cat: AdCategory;
  city: string;
  uf: string;
  featured: boolean;
  views: number;
  seller: string;
  wa: string;
  yt?: string;
  photo?: string;
  desc: string;
  gradient: string;
  badgeLabel: string;
}

export interface PlanOption {
  id: string;
  name: string;
  subtitle: string;
  price: number;
}
