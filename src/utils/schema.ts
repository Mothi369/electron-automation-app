import { z } from "zod";

import { MESSAGE } from "./constants";

export const loginSchema = z.object({
  username: z.string().min(1, { message: MESSAGE.AUTH.ReqEmail }).email(),
  password: z.string().min(8, { message: MESSAGE.AUTH.ReqPass }),
});

export type ZLogin = z.infer<typeof loginSchema>;

export const signUpSchema = z
  .object({
    username: z.string().min(3, { message: MESSAGE.AUTH.ReqUsername }).max(50),
    email: z.string().email(),
    password: z.string().min(8),
    confirmPassword: z
      .string()
      .min(1, { message: MESSAGE.AUTH.ReqConfirmPass }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: MESSAGE.AUTH.PassDoNotMatch,
  });

export type ZSignUp = z.infer<typeof signUpSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().min(1, { message: MESSAGE.AUTH.ReqEmail }).email(),
});

export type ZForgotPassword = z.infer<typeof forgotPasswordSchema>;

export const verifyOtpSchema = z.object({
  otp: z.string().min(6, { message: MESSAGE.AUTH.OtpMin6 }),
});

export type ZVerifyOtp = z.infer<typeof verifyOtpSchema>;

export const confirmPasswordSchema = z
  .object({
    password: z.string().min(8),
    confirmPassword: z
      .string()
      .min(1, { message: MESSAGE.AUTH.ReqConfirmPass }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: MESSAGE.AUTH.PassDoNotMatch,
  });

export type ZConfirmPassword = z.infer<typeof confirmPasswordSchema>;

export const addBDetailsSchema = z.object({
  GSTINNo: z.string().min(1, { message: MESSAGE.BUSINESS.ReqId }),
  businessName: z.string().min(1, { message: MESSAGE.BUSINESS.ReqName }),
});

export type ZAddBDetailsSchema = z.infer<typeof addBDetailsSchema>;

export const setBKeysSchema = z.object({
  username: z.string().min(1, { message: MESSAGE.AUTH.ReqUsername }),
  password: z.string().min(1, { message: MESSAGE.AUTH.ReqPass }),
});

export type ZSetBKeysSchema = z.infer<typeof setBKeysSchema>;

export const userEditSchema = z.object({
  firstName: z
    .string()
    .min(1, { message: MESSAGE.USER.ReqFirstName })
    .max(50, { message: MESSAGE.USER.minFirstName }),
  lastName: z
    .string()
    .min(1, { message: MESSAGE.USER.ReqLastName })
    .max(50, { message: MESSAGE.USER.minLastName }),
  address: z
    .string()
    .min(1, { message: MESSAGE.USER.ReqAddress })
    .max(255, { message: MESSAGE.USER.minAddress }),
  phoneNumber: z
    .string()
    .max(15, { message: MESSAGE.USER.ReqPhone })
    .optional(),
  profileImage: z.any().optional(),
});

export type ZUserEditSchema = z.infer<typeof userEditSchema>;

export const uploadFileSchema = z.object({
  xls_file: z.any().optional(),
});

export type ZUploadFileSchema = z.infer<typeof uploadFileSchema>;

export const uploadPDFFileSchema = z.object({
  pdf_file: z.any().optional(),
});

export type ZUploadPDFFileSchema = z.infer<typeof uploadPDFFileSchema>;

export const resetPasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(8, { message: MESSAGE.AUTH.ReqCurrentPass }),
    password: z.string().min(8, { message: MESSAGE.AUTH.ReqPass }),
    confirmPassword: z.string().min(1, { message: MESSAGE.AUTH.ReqPass }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: MESSAGE.AUTH.PassDoNotMatch,
  });

export type ZResetPasswordSchema = z.infer<typeof resetPasswordSchema>;

export const addSupportCenterSchema = z.object({
  senderEmail: z.string().email().optional().readonly(),
  subject: z.string().min(1, { message: MESSAGE.SUPPORT.ReqSubject }),
  issue: z.string().min(1, { message: MESSAGE.SUPPORT.ReqIssueDesc }),
  priority: z.string().min(1, { message: MESSAGE.SUPPORT.ReqPriority }),
  attachments: z.any().refine((file: any) => file.length > 0, {
    message: MESSAGE.SUPPORT.ReqAttachment,
  }),
});

export type ZAddSupportCenterSchema = z.infer<typeof addSupportCenterSchema>;

export const validateVatSchema = z.object({
  amount1a: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  vatAmount1a: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  adjustment1a: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  amount1b: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  vatAmount1b: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  adjustment1b: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  amount1c: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  vatAmount1c: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  adjustment1c: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  amount1d: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  vatAmount1d: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  adjustment1d: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  amount1e: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  vatAmount1e: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  adjustment1e: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  amount1f: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  vatAmount1f: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  adjustment1f: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  amount1g: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  vatAmount1g: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  adjustment1g: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  amount2: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  vatAmount2: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  amount3: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  vatAmount3: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  amount4: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  amount5: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  amount6: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  vatAmount6: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  amount7: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  vatAmount7: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  adjustment7: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  totalAmount8: z.string(),
  totalVatAmount8: z.string(),
  totalAdjustment8: z.string(),
  amount9: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  vatAmount9: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  adjustment9: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  amount10: z.string().min(1, { message: MESSAGE.VAT.Form.REQUIRED }),
  // vatAmount10: z.string().min(1),
  // adjustment10: z.string().min(1),
  totalAmount11: z.string(),
  totalVatAmount11: z.string(),
  // totalAdjustment11: z.string(),
  amount12: z.string(),
  vatAmount12: z.string(),
  // adjustment12: z.string(),
  amount13: z.string(),
  vatAmount13: z.string(),
  // adjustment13: z.string(),
  amount14: z.string(),
  vatAmount14: z.string(),
  adjustment14: z.string(),
  excessTaxRefundRequest15: z
    .string()
    .min(1, { message: MESSAGE.VAT.Form.refundError }),
});

export type ZValidateVatSchema = z.infer<typeof validateVatSchema>;

export const validateProductSchema = z.object({
  companyName: z.string().min(1, "Company name is required").optional(),
  TRNnumber: z
    .string()
    .regex(/^\d{15}$/, "TRN must be a 15-digit number.")
    .optional(),
  productName: z.string().min(1, "Product name is required."),
  productType: z.string().min(1, "Product type is required."),
});

export type ZValidateProductSchema = z.infer<typeof validateProductSchema>;

// vat add business schemas ---------------------------------------------------------------

// const addBusinessOneSchema = z.object({
//   businessName: z
//     .string()
//     .min(1, { message: MESSAGE.VAT.businessErrors.businessName.required }),
//   trnNumber: z
//     .string()
//     .regex(/^\d{15}$/, MESSAGE.VAT.businessErrors.trnNumber.format),
//   taxEntity: z
//     .string()
//     .min(1, { message: MESSAGE.VAT.businessErrors.taxEntity }),
//   establishment: z
//     .string()
//     .min(1, { message: MESSAGE.VAT.businessErrors.establishment }),
//   designatedZone: z
//     .string()
//     .min(1, { message: MESSAGE.VAT.businessErrors.designatedZone }),
//   description: z.string().optional(),
//   businessType: z
//     .string()
//     .min(1, { message: MESSAGE.VAT.businessErrors.businessType }),
//   industry: z.string().min(1, { message: MESSAGE.VAT.businessErrors.industry }),
//   products: z
//     .string()
//     .min(1, { message: MESSAGE.VAT.businessErrors.products.required }),
//   headOffice: z
//     .string()
//     .min(1, { message: MESSAGE.VAT.businessErrors.headOffices }),
// });

// export type ZAddBusinessOneSchema = z.infer<typeof addBusinessOneSchema>;

export const authorizedSignatorySchema = z.object({
  authorizedSignatoryName: z
    .string()
    .min(1, MESSAGE.VAT.businessErrors.authorizedSignatory.name.required)
    .max(100, MESSAGE.VAT.businessErrors.authorizedSignatory.name.maxLength),
  authorizedSignatoryEmailId: z
    .string()
    .email(MESSAGE.VAT.businessErrors.authorizedSignatory.email.invalid)
    .min(1, MESSAGE.VAT.businessErrors.authorizedSignatory.email.required),
  authorizedSignatoryDesignation: z
    .string()
    .min(1, MESSAGE.VAT.businessErrors.authorizedSignatory.designation.required)
    .max(
      50,
      MESSAGE.VAT.businessErrors.authorizedSignatory.designation.maxLength
    ),
  authorizedSignatoryStatus: z.string().optional(),
});

export type ZValidateAuthorizedSignatorySchema = z.infer<
  typeof authorizedSignatorySchema
>;

export const shareholderSchema = z.object({
  shareholderName: z
    .string()
    .min(1, {
      message: MESSAGE.VAT.businessErrors.shareholders.shareholderName.required,
    })
    .max(100, {
      message:
        MESSAGE.VAT.businessErrors.shareholders.shareholderName.maxLength,
    }),
  shareholderNumber: z
    .string()
    .min(1, {
      message:
        MESSAGE.VAT.businessErrors.shareholders.shareholderNumber.required,
    })
    .regex(/^\d+$/, {
      message:
        MESSAGE.VAT.businessErrors.shareholders.shareholderNumber.invalid,
    }),
  numberOfSharesHeld: z
    .string()
    .min(1, {
      message: MESSAGE.VAT.businessErrors.shareholders.numberOfSharesHeld.min,
    })
    .regex(/^\d+$/, {
      message:
        MESSAGE.VAT.businessErrors.shareholders.numberOfSharesHeld.invalid,
    }),
  percentageOfTotalNumberOfSharesIssued: z
    .string()
    .min(1, {
      message:
        MESSAGE.VAT.businessErrors.shareholders.percentageOfTotalSharesIssued
          .required,
    })
    .regex(/^\d+(\.\d+)?$/, {
      message:
        MESSAGE.VAT.businessErrors.shareholders.percentageOfTotalSharesIssued
          .invalid,
    })
    .refine(
      (val) => {
        const number = parseFloat(val);
        return !isNaN(number) && number >= 0 && number <= 100;
      },
      {
        message:
          MESSAGE.VAT.businessErrors.shareholders.percentageOfTotalSharesIssued
            .invalid,
      }
    ),
});

export const branchSchema = z.object({
  branchLocation: z
    .string()
    .min(1, MESSAGE.VAT.businessErrors.branches.branchLocation.required),
  branchEmail: z
    .string()
    .email(MESSAGE.VAT.businessErrors.branches.branchEmail.invalid)
    .min(1, MESSAGE.VAT.businessErrors.branches.branchEmail.required),
  branchContact: z
    .string()
    .min(1, MESSAGE.VAT.businessErrors.branches.branchContact.required),
  // .regex(
  //   /^\+?\d{1,4}(?:\s\d{1,4}){1,4}$/,
  //   MESSAGE.VAT.businessErrors.branches.branchContact.invalid
  // ),
  branchProducts: z
    .string()
    .min(1, MESSAGE.VAT.businessErrors.branches.branchProducts.required)
    .max(200, MESSAGE.VAT.businessErrors.branches.branchProducts.maxLength),
});

export type ZAuthorizedSignatorySchema = z.infer<
  typeof authorizedSignatorySchema
>;
export type ZShareholderSchema = z.infer<typeof shareholderSchema>;
export type ZBranchSchema = z.infer<typeof branchSchema>;

export const addBusinessTwoSchema = z.object({
  businessName: z
    .string()
    .min(1, { message: MESSAGE.VAT.businessErrors.businessName.required }),
  businessLocation: z
    .string()
    .min(1, { message: MESSAGE.VAT.businessErrors.businessLocation.required }),
  businessEmail: z
    .string()
    .email(MESSAGE.VAT.businessErrors.businessEmail.invalid)
    .min(1, MESSAGE.VAT.businessErrors.businessEmail.required),
  businessContact: z
    .string()
    .min(1, MESSAGE.VAT.businessErrors.businessContact.required),
  // .regex(
  //   /^\+?\d{1,4}(?:\s\d{1,4}){1,4}$/,
  //   MESSAGE.VAT.businessErrors.businessContact.invalid
  // ),
  trnNumber: z
    .string()
    .regex(/^\d{15}$/, MESSAGE.VAT.businessErrors.trnNumber.format),
  taxEntity: z
    .string()
    .min(1, { message: MESSAGE.VAT.businessErrors.taxEntity }),
  establishment: z
    .string()
    .min(1, { message: MESSAGE.VAT.businessErrors.establishment }),
  designatedZone: z
    .string()
    .min(1, { message: MESSAGE.VAT.businessErrors.designatedZone }),
  description: z
    .string()
    .min(1, { message: MESSAGE.VAT.businessErrors.description })
    .refine((val) => !val || val.length >= 10, {
      message: MESSAGE.VAT.businessErrors.description,
    }),
  businessType: z
    .string()
    .min(1, { message: MESSAGE.VAT.businessErrors.businessType }),
  industry: z.string().min(1, { message: MESSAGE.VAT.businessErrors.industry }),
  products: z
    .string()
    .min(1, { message: MESSAGE.VAT.businessErrors.products.required }),
  headOffice: z
    .string()
    .min(1, { message: MESSAGE.VAT.businessErrors.headOffices }),
  authorizedSignatories: z
    .array(authorizedSignatorySchema)
    .min(1, {
      message: MESSAGE.VAT.businessErrors.authorizedSignatory.required,
    })
    .default([]),
  shareholders: z
    .array(shareholderSchema)
    .min(1, {
      message: MESSAGE.VAT.businessErrors.shareholders.required,
    })
    .default([]),
  branches: z
    .array(branchSchema)
    .min(1, {
      message: MESSAGE.VAT.businessErrors.branches.required,
    })
    .default([]),
});

export type ZAddBusinessTwoSchema = z.infer<typeof addBusinessTwoSchema>;

export const InvoiceBusinessSchema = z.object({
  businessId: z.string().optional(),
  orgid: z.string().optional(),
  trnNumber: z.string().optional(),
  uniqueBusinessName: z.string().optional(),
  businessName: z.string().optional(),
  createdOn: z.string().optional(),
  _id: z.string(),
  user: z.string().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const combinedBusinessSchema = addBusinessTwoSchema.merge(
  InvoiceBusinessSchema
);
export type ZCombinedBusinessSchema = z.infer<typeof combinedBusinessSchema>;
