export const dashBoardKeys = {
  vatData: "vatData",
};

export const companyInfoKeys = {
  aboutUs: "aboutUs",
  authorizedSignatory: "authorizedSignatory",
  shareHolderInfo: "shareHolderInfo",
  branchInfo: "branchInfo",
};

export const returnForThePeriodKeys = {};

export const preferencesKeys = {};

export const VAT_BUSINESS_KEYS = {
  ALL: (search: string, page: string) => ["business_list", search, page],
  BY_TRN: (trnNumber: string, trn: string) => [
    "vat_search_trn",
    trnNumber,
    trn,
  ],
};

export const FILE_VAT = {
  VALIDATE: () => ["validate_erp_invoices"],
  STATUS: () => ["vat_invoices_status"],
  FILES: (invoiceIds: string, page: string) => [
    "invoice_vat_details",
    invoiceIds,
    page,
  ],
};
