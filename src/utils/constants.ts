export const LOCAL_KEY = "TAX_LAB_LOCAL";
export const SESSION_KEY = "TAX_LAB_USER";
export const COOKIE_KEY_AT = "TAX_LAB_COOKIE_AT";
export const COOKIE_KEY_RT = "TAX_LAB_COOKIE_RT";

export interface LogItem {
  _id: string;
  action: string;
  type: string;
  createdOn: string;
}

export interface ExciseHistoryItem {
  _id: string;
  uploadedBy: string;
  fileName: string;
  uploadedOn: string;
  uploadedFormName: string;
  exciseId: string;
  fileUrl: string;
  v: number;
}

export interface ExciseHistoryResponse {
  data: ExciseHistoryItem[];
  page: IPaginationData;
}

export interface IPaginationData {
  totalPages: number;
  currentPage: number;
  totalItems: number;
}

export interface LogsResponse {
  data: {
    [key: string]: LogItem[];
  };
}

export const ROLES_TYPE = {
  PORTAL: "portal_user",
  VAT: "vat_user",
  EXCISE: "excise_user",
} as const;

export const COMPANY_LIST = "companyList";

export type FormData = {
  companyName: string;
  productType: string;
  productName: string;
  exciseForm: string;
  file: File | null;
};

export type MappedData = {
  key: string;
  name: string;
  value: string | number;
  dataType: string | number;
};

export type UploadTemplatePayload = {
  queryString: string;
  formData: FormData;
};
export type Errors = {
  companyName?: string;
  productType?: string;
  productName?: string;
  exciseForm?: string;
  file?: string;
};

export const EXCISE_FORM_CONSTANTS = {
  COMPANY_NAME: "Company Name",
  PRODUCT_TYPE: "Product Type",
  PRODUCT_NAME: "Product Name",
  EXCISE_FORM: "Select Excise Form",
  FILE_UPLOAD: {
    TITLE: "Choose a file or drag & drop it here",
    FORMAT_INFO: "Only XLSX format is valid, up to 50MB",
    BROWSE_BUTTON: "Browse File",
  },
  BUTTONS: {
    PREVIEW: "Preview",
    PROCEED: "Proceed",
  },
  PLACEHOLDERS: {
    SELECT_COMPANY: "Select Company",
    SELECT_PRODUCT_TYPE: "Select Product Type",
    SELECT_PRODUCT: "Select Product",
    SELECT_EXCISE_FORM: "Select Excise Form",
  },
};

export const SCHEMA_REQUIREMENT = {
  COMPANY_NAME: "Company Name is required.",
  FORM_NAME: "Excise Form Name is required.",
  PRODUCT_NAME: "Product Name is required.",
  PRODUCT_TYPE: "Product Type is required.",
  FILE_URL: "Product Type is required.",
  REQUIREMENT: "This field is required.",
};

export const ERRORS = {
  400: "Oops! Something went wrong with your request. Please try again.",
  401: "Sorry, you're not authorized to access this resource. Please log in or check your credentials.",
  403: "Access denied! You don't have permission to view this content.",
  404: "Sorry, the requested information couldn't be found. Please double-check the URL.",
  405: "Oops! The requested method is not allowed on this resource.",
  500: "Oops! Something went wrong on our end. We're working to fix it. Please try again later.",
  502: "Oops! We're experiencing issues connecting to the server. Please try again later.",
  503: "Sorry, the service is currently unavailable. Please try again later.",
};

export const logsEnums = {
  USER: "user",
} as { [key: string]: string };

export const UserKeys = {
  firstName: "First Name",
  lastName: "Last Name",
  phone: "Phone",
  address: "Address",
};

export const ErpsEnums: { [key: string]: string } = {
  msDynamics: "Microsoft Dynamics",
  oracleFusion: "Oracle Fusion",
  sap: "SAP",
  invoice: "Invoice",
  ewaybill: "E-Way Bill",
};

export const MESSAGE = {
  AUTH: {
    PassDoNotMatch: "Passwords do not match",
    ReqUsername: "Username is required",
    ReqConfirmPass: "Confirm Password is required",
    ReqPass: "Password is required",
    ReqEmail: "Email is required",
    ReqCurrentPass: "Current Password is required",
    OtpMin6: "OTP should be a minimum 6-digit number",
    Logout: "You are about to logout",
    SuccessSavePass: "Password is Successfully changed",
    NOT_FOUND: "User not found, please try again",
  },
  BUSINESS: {
    ReqId: "Business ID number is required",
    ReqName: "Business name is required",
    NotSelected: "Please select a business",
    NotValidated: "Business is not validated",
    NotAdded: "Business(es) are not added",
  },
  USER: {
    ReqFirstName: "First name is required",
    minFirstName: "First name must be at most 50 characters long",
    ReqLastName: "Last name is required",
    minLastName: "Last name must be at most 50 characters long",
    ReqAddress: "Address is required",
    minAddress: "Address must be at most 255 characters long",
    ReqPhone: "Phone number must be at most 15 characters long",
  },
  SUPPORT: {
    ReqSubject: "Subject is required",
    ReqIssueDesc: "Issue description is required",
    ReqPriority: "Priority is required",
    ReqAttachment: "Attachment(s) is required",
    Sent: "Request has been sent to the support center",
  },
  CHAT: {
    LoadFailed: "Failed load chat bot, please retry later.",
  },
  BILL: {
    GENERATED: "The selected E-way bil(s) have been generated",
    WAIT: "Please wait while we retrieve the latest E-way bills",
    CANCEL: "The selected E-way bil(s) have been Cancelled",
    DOWNLOADED: "The selected E-way bill(s) have been successfully downloaded",
    CANCELING: "Cancelling the selected E-waybills(s)",
  },
  INVOICE: {
    GENERATED: "The selected invoice(s) have been generated",
    WAIT: "Please wait while we retrieve the latest invoices",
    CANCEL: "The selected invoice(s) have been Cancelled",
    DOWNLOADED: "The selected Invoice(s) have been successfully downloaded",
    CANCELING: "Cancelling the selected invoice(s)",
    SELECT_DATE: "Select date before continuing",
    NOT_DOWNLOADED: "Could not download the invoice(s)",
    MISSING_XML: "invoice(s) missing cleared Invoice.",
  },
  FILE: {
    NO_CHANGE: "No changes found",
    EDIT_TO_CHANGE: "Edit the file(s) to make changes",
    INVALID_PDF: "Invalid file. Please select a pdf file",
    SELECT_PDF: "Please select a pdf file",
    NOTE_PDF: "Only PDF format is valid, up to 10MB",
    NOTE_XLS: "Only XLS format is valid, up to 10MB",
    SELECT_XLS: "Please select a xls file",
    INVALID_XLS: "Invalid file. Please select a xls file",
    SavedErrorReport:
      "Your error report for the invoice has been successfully saved",
    savedRectificationReport:
      "Your report for the invoice has been successfully saved",
  },
  VAT: {
    Form: {
      FILE_ASK: "Are you sure you want to File to FTA?",
      SENT_FOR_FILING: "VAT has been submitted for filing to the FTA",
      refundError: "Please select either Yes or No",
      SAVED: "The details were saved successfully",
      SAVED_CONTINUE: "Continue to Switch Business",
      UPDATED: "The details were updated successfully",
      Failed: "Failed to save, try again",
      DELETE: "Are you sure you want to delete this business?",
      DELETE_ERROR: "Failed to delete business",
      Add_Confirmation: "Continue to add business?",
      Update_Confirmation: "Continue to update business?",
      REQUIRED: "Field cannot be empty",
      ADDED: {
        authorizedSignatories: "Added a authorized signatory.",
        shareholders: "Added a shareholder",
        branches: "Added branch information",
      },
      GROUP: {
        name: {
          required: "Group Name is required",
        },
        DELETE: "Do you want to delete this group?",
      },
    },
    businessErrors: {
      description: "Description should be at least 10 characters long",
      businessName: {
        required: "Business Name is required",
      },
      businessLocation: {
        required: "Business location Name is required",
      },
      businessEmail: {
        required: "Email is required",
        invalid: "Email must be a valid email address",
      },
      businessContact: {
        required: "Contact is required",
        invalid: "Contact must be a valid phone number",
      },
      trnNumber: {
        format: "TRN Number must be 15 digits long",
        required: "TRN Number is required",
      },
      taxEntity: "Select Tax Entity",
      establishment: "Select Establishment",
      designatedZone: "Select Designated Zone",
      businessType: "Business Type is required",
      industry: "Industry is required",
      products: {
        required: "Products field is required",
      },
      headOffices: "Head Office is required",
      authorizedSignatory: {
        required: "At least one authorized signatory is required",
        name: {
          required: "Authorized Signatory Name is required",
          maxLength: "Name can't exceed 100 characters",
        },
        email: {
          required: "Email is required",
          invalid: "Invalid email format",
        },
        designation: {
          required: "Designation is required",
          maxLength: "Designation can't exceed 50 characters",
        },
        deleteMessage: "Are you sure you want to delete this signatory?",
        deleted: "Authorized signatory has been deleted",
        updated: "Authorized signatory has updated",
        deletionError: "Something went wrong, cannot delete the signatory",
        updationError: "Something went wrong, cannot update the signatory",
      },
      shareholders: {
        required: "At least one shareholder information is required",
        shareholderName: {
          required: "Shareholder Name is required",
          maxLength: "Shareholder Name can't exceed 100 characters",
        },
        shareholderNumber: {
          required: "Shareholder Number is required",
          invalid: "Shareholder Number must be a valid number",
        },
        numberOfSharesHeld: {
          required: "Number of Shares Held is required",
          invalid: "Number of Shares Held must be a valid number",
          min: "Number of Shares Held must be greater than 0",
        },
        percentageOfTotalSharesIssued: {
          required: "Percentage of Total Shares Issued is required",
          invalid:
            "Percentage of Total Shares Issued must be a valid percentage",
          max: "Percentage can't exceed 100%",
        },
      },
      branches: {
        required: "At least one branch information is required",
        branchLocation: {
          required: "Branch Location is required",
        },
        branchEmail: {
          required: "Branch Email is required",
          invalid: "Branch Email must be a valid email address",
        },
        branchContact: {
          required: "Branch Contact is required",
          invalid: "Branch Contact must be a valid phone number",
        },
        branchProducts: {
          required: "Branch Products are required",
          maxLength: "Branch Products description can't exceed 200 characters",
        },
      },
    },
    business: {
      DELETE: "Do you want to delete this business?",
    },

    MODAL: {
      IS_REPRESENTATIVE:
        "Is this business the designated representative member of the entity?",
      IS_TAX_WRAP: "Is the business a member of a tax-wrap entity?",
      IS_NON_RESIDENT: "Is the business considered non-resident?",
      IS_REVERSE:
        "Is the business engaged in supplying goods or services subject to reverse charge?",
      IS_APPORTIONMENT: "Does the business require input tax apportionment?",
      IS_AFFILIATED: "Is the business affiliated with a group?",
    },
    ALERT: {
      RECTIFY: "Rectifying the invoice details",
      WAIT: "Please wait while we retrieve the latest details",
      VALIDATED: "Invoice has been validated",
    },
  },
  EXCISE: {
    manageProduct: {
      SUCCESS: "Product saved successfully",
      DELETE_SUCCESS: "Product deleted successfully",
      EDIT_SUCCESS: "Product edited successfully",
      DELETE_CONFIRM: "Are you sure you want to delete product?",
    },
    manageBusiness: {
      SUCCESS: "Business saved successfully",
      CREATING: "Creating new business",
      CREATING_WAIT: "Please wait while we fetch your businesses",
      TRN_EXISTS: "TRN Number already in use",
    },
    manageExcise: {
      DELETE: "Excise draft deleted",
      UPDATE: "Excise Form fields updated successfully",
      FTA: "Excise Form filed to FTA successfully",
      SAVE: "Templates saved successfully",
      UPLOAD_TEMPLATE: "Excise Template uploaded successfully",
      ERROR_UPLOAD_TEMPLATE: "Excise Form Template failed to upload",
    },
  },
};

export const TAGLINES = {
  VAT: "Effortlessly digitize and manage your invoices with our user-friendly e-invoicing solution.",
  Excise:
    "Simplify tax compliance with accurate and timely VAT returns facilitated by our intuitive platform.",
  Invoice:
    "Navigate excise regulations effortlessly with our specialized services, ensuring compliance and peace of mind",
};

export const taxEntityEnums = {
  SOLE_PROPRIETORSHIPS: "Sole proprietorships",
  PARTNERSHIP: "Partnerships",
  CORPORATIONS: "Corporations",
  S_CORPORATIONS: "S corporations",
  LIMITED_LIABLILTIY_COMPANY: "Limited liability company",
};

export const EstablishmentEnums = {
  AJMAN: "Ajman",
  DUBAI: "Dubai",
  ABU_DHABI: "Abu Dhabi",
  SHARJAH: "Sharjah",
  UMM_AL_QUWAIN: "Umm Al Quwain",
  RAS_AL_KHAIMAH: "Ras Al Khaimah",
  FUJAIRAH: "Fujairah",
};

export const DesignatedZoneEnums = {
  FREE_ZONE: "Free Zone",
  MAINLAND: "Mainland",
  OFFSHORE: "Offshore",
};

export const SignatoryStatus = {
  APPROVED: "Approved",
  DECLINED: "Declined",
  PENDING: "Pending",
};

export const addBusinessFormSections: { [key: string]: string } = {
  authorizedSignatoryForm: "authorizedSignatories",
  shareholderInformationForm: "shareholders",
  branchingInformationForm: "branches",
};

export const addBusinessTitle: { [key: string]: string } = {
  authorizedSignatoryForm: "Authorized Signatory",
  shareholderInformationForm: "Shareholder Information",
  branchingInformationForm: "Branch Information",
};

export interface IQuarters {
  key: string;
  value: { startMonth: number; endMonth: number };
}

export const quarters: IQuarters[] = [
  { key: "January - March", value: { startMonth: 0, endMonth: 2 } },
  { key: "April - June", value: { startMonth: 3, endMonth: 5 } },
  { key: "July - September", value: { startMonth: 6, endMonth: 8 } },
  { key: "October - December", value: { startMonth: 9, endMonth: 11 } },
];

export const quartersWithKeys: { [key: string]: IQuarters } = {
  "January - March": {
    key: "January - March",
    value: { startMonth: 0, endMonth: 2 },
  },
  "April - June": {
    key: "April - June",
    value: { startMonth: 3, endMonth: 5 },
  },
  "July - September": {
    key: "July - September",
    value: { startMonth: 6, endMonth: 8 },
  },
  "October - December": {
    key: "October - December",
    value: { startMonth: 9, endMonth: 11 },
  },
};

export const TOOLTIP_TITLE = {
  DOWNLOAD_XML: "Download XML File",
  DOWNLOAD_ERROR: "Download Error Report",
  INVOICE: {
    VERIFY: "Verify",
  },
  CLOSE_PROCESS: `Close Process`,
  RESET: `Reset`,
  VAT: {
    FILE_VAT: "The Details will be saved and re-validated",
    DOWNLOAD_REPORT: "Download Rectify Report History",
    GROUP: {
      ADD_BUSINESS:
        "Group will be saved and the following business will be added to the group",
      TRN: "Tax Registration Number",
      CREATE_GROUP_CLOSE: "Save Group and close",
      REPRESENTATIVE_BUSINESS: "Representative tax entity",
    },
  },
};

export const InvoiceTypekey: { [key: string]: string } = {
  Standard: "Standard Invoice",
  Credit: "Credit Note",
  Debit: "Debit Note",
};

type TRefValueKey = {
  text: string;
  subtext: string;
  restart?: boolean;
  redirect?: true;
  actionText?: string;
};
interface IReferenceKeys {
  [key: string]: TRefValueKey;
}

export const referenceInvoiceStatus: IReferenceKeys = {
  "Invoice with this ID is not yet cleared.": {
    text: "The Invoice you selected is not yet sent to ZATCA.",
    subtext:
      "We suggest you to edit the same Invoice and proceed to clear the same",
    redirect: true,
    actionText: "Find Invoice",
  },
  "Invoice is Cleared": {
    text: "Valid Invoice found",
    subtext: "Proceed to Next Step",
  },
  "Invalid Invoice Document Reference": {
    text: "This Invoice does not exist. ",
    actionText: "Create Standard Invoice",
    subtext: "We recommend to create a new Invoice and clear the same.",
    restart: true,
  },
};
export type TInvoiceStatus =
  | "Generated"
  | "In progress"
  | "Incomplete"
  | "Cancelled"
  | "Validated"
  | "Not Generated";
export const INVOICE_STATUS: {
  [key in TInvoiceStatus]: string;
} = {
  Generated: "Generated",
  "In progress": "In progress",
  Incomplete: "Incomplete",
  Cancelled: "Cancelled",
  Validated: "Validated",
  "Not Generated": "Not Generated",
};

export type TInvoiceType =
  | "Standard"
  | "Debit"
  | "Credit"
  | "Simplified"
  | "Simplified Credit"
  | "Simplified Debit";

export const INVOICE_TYPE: {
  [key in TInvoiceType]: string;
} = {
  Standard: "Standard",
  Debit: "Debit",
  Credit: "Credit",
  Simplified: "Simplified",
  "Simplified Credit": "SimplifiedCredit",
  "Simplified Debit": "SimplifiedDebit",
};
