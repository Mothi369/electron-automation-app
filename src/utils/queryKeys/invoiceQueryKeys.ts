import { TDateRange } from "@/utils/methods";

export const INVOICE_QUERY_KEYS = {
  BUSINESS_LIST: (search?: string) => ["business_list", search],
  VALIDATE: () => ["validateFileProcess"],
  VALIDATE_STATUS: () => ["invoiceValidationStatus"],
  ERP_LIST: (business: string) => ["ErpList", business],
  INVOICE_FROM_ERP: (
    erpType: string,
    erpDate: string,
    selectedRange: TDateRange<Date>,
    invoiceType: string
  ) => ["ERPInvoiceList", erpType, erpDate, selectedRange, invoiceType],
  HISTORY: (search: string, fromDate: string, toDate: string, page: string) => [
    "invoice_history",
    fromDate,
    toDate,
    page,
    search,
  ],
  INVOICES: (
    search: string,
    fromDate: string,
    toDate: string,
    page: string,
    invoiceStatus: string,
    invoiceType: string
  ) => [
    "invoices_all",
    search,
    fromDate,
    toDate,
    page,
    invoiceStatus,
    invoiceType,
  ],
  // LOGS: (search: string) => ["user_logs", search],
  LOGS: (params: { search: string; userId: string }) => [
    "logs",
    params.search,
    params.userId,
  ],

  PROFILE_LOGS: (search: string, profileId: string) => [
    "profile-logs",
    search,
    profileId,
  ],
  VERIFY_REF: (search: string) => ["reference_invoice_number", search],
  ALL_EXCEL_FILES: (file: any) => ["invoice_excel_files", file],
};
