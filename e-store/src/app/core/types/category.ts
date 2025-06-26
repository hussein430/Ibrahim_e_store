export interface ICategory {
  _id: string;
  name: string;
  image?: string;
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
