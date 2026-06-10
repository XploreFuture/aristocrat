export type Category = {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  description?: string;
};

export type Saree = {
  _id: string;
  name: string;
  slug: string;
  price: number;
  discountPrice?: number;
  stock: number;
  fabric?: string;
  color?: string;
  description?: string;
  images: string[];
  category?: Category;
  isFeatured?: boolean;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type CartItem = Saree & {
  quantity: number;
};