import { z } from "zod";

export const validateExciseProductSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  formName: z.string().min(1, "Excise Form Name is required"),
  productName: z.string().min(1, "Product Name is required."),
  productType: z.string().min(1, "Product Type is required."),
  //fileUrl: z.string().min(1, "Product Type is required."),
});

export type ZValidateExciseProductSchema = z.infer<
  typeof validateExciseProductSchema
>;


//Ex201Import
export const validateEx201Import = z.object({
  trn: z.string().min(1, "This field is required"),
  legalNameOfEntity: z.string().min(1, "This field is required"),
  legalNameOfEntityInArabic: z.string().min(1, "This field is required"),
  emirateArrivingTo: z.string().min(1, "This field is required."),
  expectedDateOfImportReleaseFromDesignatedZone: z
    .string()
    .min(1, "This field is required."),
  exciseDeclarationRelatedTo: z.string().min(1, "This field is required"),
  areImportedGoodsDtsGoods: z.string().min(1, "This field is required"),
  shipmentId: z.string().min(1, "This field is required"),
  portEntry: z.string().min(1, "This field is required"),
  itemCode: z.string().min(1, "This field is required."),
  hsCode: z.string().min(1, "This field is required."),
  countryOfOrigin: z.string().min(1, "Excise name is required"),
  brandName: z.string().min(1, "This field is required"),
  itemDescription: z.string().min(1, "This field is required."),
  unitOfMeasurement: z.string().min(1, "This field is required."),
  productDescription: z.string().min(1, "Excise name is required"),
  excise: z.string().min(1, "This field is required"),
  retailSellingPrice: z.string().min(1, "This field is required."),
  designatedPrice: z.string().min(1, "This field is required."),
  quantity: z.string().min(1, "This field is required."),
  name: z.string().min(1, "This field is required."),
  nameInArabic: z.string().min(1, "This field is required."),
  mobileCountryCode: z.string().min(1, "This field is required."),
  number: z.string().min(1, "This field is required."),
  email: z.string().min(1, "This field is required."),
  dateOfSubmission: z.string().min(1, "This field is required."),
 
});

export type ZValidateEx201ImportSchema = z.infer<typeof validateEx201Import>;

//Ex202A
export const validateEx202AConsumption = z.object({
  legalNameEntity: z.string().min(1, "This field is required"),
  legalNameEntityArabic: z.string().min(1, "This field is required"),
  emirateArrivingTo: z.string().min(1, "This field is required."),
  expectedDateOfImport: z.string().min(1, "This field is required."),
  exciseDeclarationRelatedTo: z.string().min(1, "This field is required"),
  portEntry: z.string().min(1, "This field is required"),
  itemCode: z.string().min(1, "This field is required."),
  hsCode: z.string().min(1, "This field is required."),
  countryOfOrigin: z.string().min(1, "Excise name is required"),
  brandName: z.string().min(1, "This field is required"),
  itemDescription: z.string().min(1, "This field is required."),
  unitOfMeasurement: z.string().min(1, "This field is required."),
  productDescription: z.string().min(1, "Excise name is required"),
  excise: z.string().min(1, "This field is required"),
  retailSellingPrice: z.string().min(1, "This field is required."),
  designatedPrice: z.string().min(1, "This field is required."),
  quantity: z.string().min(1, "This field is required."),
  name: z.string().min(1, "This field is required."),
  nameInArabic: z.string().min(1, "This field is required."),
  mobileCountryCode: z.string().min(1, "This field is required."),
  number: z.string().min(1, "This field is required."),
  email: z.string().min(1, "This field is required."),
  dateOfSubmission: z.string().min(1, "This field is required."),
  /* }), */
});

export type ZValidateEx202AConsumptionSchema = z.infer<
  typeof validateEx202AConsumption
>;
