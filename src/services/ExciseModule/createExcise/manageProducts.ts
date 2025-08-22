import { getAPI } from "@/services/genericRequests";

import { PRODUCT_DETAILS } from "../../genericPaths";

export async function getCompanyList() {
  const response = await getAPI(`${PRODUCT_DETAILS.companyName}/T3STORG1D`);
  return response;
}
