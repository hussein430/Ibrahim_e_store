export interface IBrandReq {
  _id: string;
  name: string;
  image: string | null;
}

export interface IBrand {
  _id: string;
  name: string;
  image?: string;
}

export interface IBrandApiResponse {
  status: string;
  length: number;
  pageResults: {
    page: number;
    limit: number;
    pageCount: number;
  };
  data: IBrand[];
}
