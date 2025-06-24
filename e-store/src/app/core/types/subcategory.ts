export interface ISubcategoryReq {
  name: string;
  image: string | null;
}

export interface ISubcategory {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ISubcategoryApiResponse {
  status: string;
  length: number;
  pageRuselts: {
    page: number;
    limit: number;
    pageCount: number;
  };
  data: ISubcategory[];
}
