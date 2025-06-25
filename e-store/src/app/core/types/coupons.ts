export interface ICouponReq {
  name: string;
  expire: Date;
  discount: number;
}

export interface ICoupon {
  _id: string;
  name: string;
  expire: Date;
  discount: number;
}

export interface ICouponApiResponse {
  status: string;
  length: number;
  pageRuselts: {
    page: number;
    limit: number;
    pageCount: number;
  };
  data: ICoupon[];
}
