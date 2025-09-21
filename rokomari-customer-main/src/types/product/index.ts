export interface Product {
  _id: string;
  featuredImg: string;
  inStock: boolean;
  description: {
    name: string;
    slug: string;
    unit: string;
    status: string;
  };
  productInfo: {
    price: number;
    salePrice?: number;
    quantity: number;
    discount: number;
    createdAt: string;
    updatedAt: string;
  };
}


export interface ProductResponse {
  _id: string;
  featuredImg: string;
  description: {
    name: string;
    slug: string;
    unit: string;
    status: string;
  };
  productInfo: {
    price: number;
    salePrice?: number;
    quantity: number;
    discount: number;
    createdAt: string;
    updatedAt: string;
  };
}