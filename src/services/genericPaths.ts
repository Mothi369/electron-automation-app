function authPaths() {
  const base = "/auth";

  return {
    base,
    signup: `${base}/signup`,
    forgot: `${base}/forgot-password`,
    verify: `${base}/verify-otp`,
    login: `${base}/login`,
    reset: `${base}/reset-password`,
    logout: `${base}/logout`,
    googleSso: `/authsso/login?accessToken=`,
    me: `${base}/me`,
    changePassword: `/user/change-password`,
  };
}

export const AUTH = authPaths();

function userPaths() {
  const base = "/user";

  return {
    base,
    savePreferences: `${base}/preferences`,
    uploadProfile: `/user/image/upload`,
    deleteProfile: `/user/image/delete`,
  };
}

export const USER = userPaths();

function userBusiness() {
  const base = "/user-business";

  return {
    base,
    getUserBusiness: `${base}/businesses`,
    addBusiness: `${base}`,
    pieChart: {
      base: `${base}/business`,
      ewaybills: `type/ewaybills/graph-points`,
      invoice: `type/invoices/graph-points`,
      all: `type/all/graph-points`,
    },
    vatBusiness: "/vat-business",
  };
}

export const BUSINESS = userBusiness();

function vatCompanyInfo() {
  const base = "/vat/vat-business";

  return {
    base,
    getAboutUsPath: `${base}/about-us`,
    getAuthorizedSignatoryPath: `${base}/authorized-signatory`,
    getShareHolderPath: `${base}/shareholder-information`,
    getBranchPath: `${base}/branch-information`,
  };
}

export const VAT_COMPANY_INFO = vatCompanyInfo();
function userPortal() {
  const base = "/user-portal";

  return {
    base,
    invoice: `${base}/invoice`,
    eWayBill: `${base}/e-bill`,
    invoiceError: `${base}/invoice/error`,
    eBillError: `${base}/e-bill/error`,
    getCurrentInvoices: `${base}/invoice/generated`,
    getInvoiceOfBusiness: `${base}/invoice/of-business`,
    getEWayBillOfBusiness: `${base}/e-bill/of-business`,
    getCurrentEWayBill: `${base}/e-bill/generated`,
    invoiceSearch: `${base}/invoice/business?search=`,
    getImportHistory: `${base}/history`,
    logs: `/log/user`,
    uploadInvoiceFile: `${base}/invoice/upload?businessId=`,
    uploadInvoicePDFFile: `${base}/invoice/upload-pdf?businessId=`,
    uploadEWayBillFile: `${base}/e-bill/upload?businessId=`,
    getInvoiceDetails: `${base}/invoice/get-one-invoice`,
    getEWayBillDetails: `${base}/e-bill/get-one-bill`,
    validateEWayBill: `${base}/e-bill/validate?`,
    validateInvoice: `${base}/invoice/validate?`,
    eWayBillStatus: `${base}/e-bill/get-status`,
    invoiceStatus: `${base}/invoice/get-status`,
    generateInvoice: `${base}/invoice/generate?businessId=`,
    generateEWayBills: `${base}/e-bill/generate?businessId=`,
    getEWayBillXLS: `${base}/e-bill/get-file-info`,
    getInvoiceXLS: `${base}/invoice/get-file-info`,
    startErp: `${base}/zatca/extract`,
    cancelInvoice: `${base}/zatca/cancel`,
    rectifyInvoice: `${base}/invoice/rectify?invoiceId=`,
    rectifyEWayBill: `${base}/e-bill/rectify?ewaybillId=`,
    getHtmlPrintFiles: `${base}/e-bill/convertPdfInvoice`,
    printFilesForEway: `${base}/e-bill/convertPdfEwayBill`,
    erps: `/business/erp/list/`,
    recentActivity: `/log`,
    gemsErp: `${base}/invoice/get-invoice-ofdate`,
  };
}

export const PORTAL = userPortal();

function supportPaths() {
  const base = "/support";

  return {
    base,
    raiseTicket: `${base}/issue`,
    supportTicketList: `${base}/ticket`,
  };
}
export const SUPPORT = supportPaths();

function vatPaths() {
  const base = "/vat";
  return {
    base,
    getBusinesses: `${base}/vat-business`,
    addBusiness: `${base}/vat-business`,
    getErps: `${base}/erp`,
    getInvoicesByDate: `${base}/erp/date-range`,
    validateERPInvoices: `${base}/invoice/validate`,
    erpInvoiceDetails: `${base}/invoice/details`,
  };
}
export const VAT = vatPaths();

function manageProducts() {
  const base = "/excise/manage-products";
  return {
    base,
    companyName: `${base}/company-names`,
    productTypes: `${base}/product-types`,
    productName: `${base}/product-names`,
    manageProduct: `${base}/product`,
    businessList: `${base}/business`,   
  };
}
export const PRODUCT_DETAILS = manageProducts();

//create excise
function createExcise() {
  const base = "/excise/manage-excise";
  return {
    base,
    uploadTemplate: `${base}/upload`,
    saveAsDraft: `${base}/draft`,
    updateDraft: `${base}/update-draft`,
    formPreview: `${base}/exciseTemplates`,
    exciseFormList: `${base}/excise-form`,
  };
}
export const MANAGE_EXCISE = createExcise();

//  listexcise
function exciseFormDetails() {
  const base = "/excise/manage-excise";
  return {
    base,
    exciseList: `${base}`,
    fileToFTA: `${base}/fta`,
    deleteExcise: `${base}`,
    filedExciseList: `${base}/status`,
  };
}
export const EXCISE = exciseFormDetails();
