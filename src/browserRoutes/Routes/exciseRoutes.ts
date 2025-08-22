export const EXCISE_DASHBOARD = {
  index: "/excise/dashboard",
};

export const MANAGE_EXCISE = {
  index: "/excise/manage-excise",
  EXCISE_DETAILS: "/excise/manage-excise/excise-details",
  CREATE_EXCISE: "/excise/manage-excise/create-excise",
};

export const MANAGE_PRODUCT = {
  index: "/excise/manage-product",
  PRODUCT_LIST: (businessName: string, businessId: string) =>
    `/excise/manage-product/${businessName}/product-list/${businessId}`,
};

export const EXCISE_HISTORY = {
  index: "/excise/history",
};

export const REPORTS_ANALYSIS = {
  index: "/excise/reports-analysis",
};

export const EXCEPTION_REPORTS = {
  index: "/excise/exception-reports",
};
