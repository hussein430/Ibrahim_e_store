export interface ISubcategory {
  _id: string;
  name: string;
  image?: string;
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
