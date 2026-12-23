export type ProductStatus = "Active" | "Draft" | "Archived";
export type OrderStatus = "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";

export interface ProductData {
  name: string;
  category: string;
  priceUSD: number;
  stock: number;
  status: ProductStatus;
}

export interface CategoryData {
  name: string;
  slug: string;
  description: string;
  activeStatus: boolean;
}

export interface OrderData {
  customerName: string;
  orderCode: string;
  totalUSD: number;
  status: OrderStatus;
}

export interface CustomerData {
  fullName: string;
  email: string;
  contactNo: string;
  notes: string;
}

export type Assignment4Resource = "products" | "categories" | "orders" | "customers";

export interface Assignment4Row {
  id: string;
  [key: string]: string | number | boolean | undefined;
}
