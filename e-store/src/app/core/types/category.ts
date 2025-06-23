export interface ICategoryReq {
  name: string;
  image: string | null;
}

export interface ICategory {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ICategoryApiResponse {
  status: string;
  length: number;
  pageRuselts: {
    page: number;
    limit: number;
    pageCount: number;
  };
  data: ICategory[];
}
