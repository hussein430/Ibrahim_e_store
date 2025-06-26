export interface ICategory {
  _id: string;
  name: string;
  image?: string;
}

export interface ICategoryApiResponse {
  status: string;
  length: number;
  pageResults: {
    page: number;
    limit: number;
    pageCount: number;
  };
  data: ICategory[];
}
