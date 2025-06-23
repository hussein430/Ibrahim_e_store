export interface IBrandReq {
  name: string;
  image: string | null;
}

export interface IBrand {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IBrandApiResponse {
  status: string;
  length: number;
  pageRuselts: {
    page: number;
    limit: number;
    pageCount: number;
  };
  data: IBrand[];
}
