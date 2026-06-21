export interface Product {
  id: string;
  name: string;
  brand: string;
  tagline: string;
  originalPrice: number;
  price: number; // 1000 INR
  rating: number;
  reviewCount: number;
  images: string[];
  features: string[];
  specifications: {
    category: string;
    details: { name: string; value: string }[];
  }[];
}

export interface CheckoutInput {
  name: string;
  phone: string;
  address: string;
  paymentMethod: 'cod'; // Cash on Delivery
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
}
