export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  tags: string[];
  shopId: string;
  image: string;
  featured: boolean;
  trending: boolean;
  shopName?: string;
}

export interface Shop {
  id: string;
  name: string;
  description: string;
  keywords: string[];
  logo: string;
  featured: boolean;
}

export interface SearchResults {
  products: Product[];
  shops: Shop[];
}
