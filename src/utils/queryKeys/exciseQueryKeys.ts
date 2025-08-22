export const EXCISE_QUERY_KEYS = {
  BUSINESS_LIST: (page: string) => ["exciseBusinessList", page],
  PRODUCT_LIST: (page: string, businessId: string) => [
    "exciseProductList",
    page,
    businessId,
  ],
};
