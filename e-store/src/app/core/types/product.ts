export interface IProduct {
  _id?: string;
  title: string;
  description: string;
  quantity: number;
  price: number;
  colors?: string[];
  imageCover: File;
  images?: File[];
  category: string; // category ID
  subcategory?: string[]; // array of subcategory IDs
  brand?: string; // brand ID
}
export interface IProductReq {
  title: string;
  description: string;
  quantity: number;
  price: number;
  colors?: string[];
  imageCover: File;
  images?: File[];
  category: string; // category ID
  subcategory?: string[]; // array of subcategory IDs
  brand?: string; // brand ID
}
export interface IProductsApiResponse {
  status: string;
  length: number;
  pageRuselts: {
    page: number;
    limit: number;
    pageCount: number;
  };
  data: IProduct[];
}
