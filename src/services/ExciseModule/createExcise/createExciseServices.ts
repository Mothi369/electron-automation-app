import { PRODUCT_DETAILS } from "@/services/genericPaths";
import { getAPI } from "../../genericRequests";

export async function fetchCompanyNames({
  queryKey,
}: {
  queryKey: [string, string];
}) {
  const orgId = queryKey[1];
  const response = await getAPI(
    `${PRODUCT_DETAILS.companyName}/${orgId}?search=`
  );
  return response.data;
}

export const fetchProductTypes = async ({
  queryKey,
}: {
  queryKey: [string, string, string];
}) => {
  const orgId = queryKey[1];
  const companyName = queryKey[2];
  const response = await getAPI(
    `${PRODUCT_DETAILS.productTypes}/${orgId}?companyName=${companyName}&search=`
  );
  return response.data;
};

export const fetchProductNames = async ({
  queryKey,
}: {
  queryKey: [string, string, string, string];
}) => {
  const orgId = queryKey[1];
  const companyName = queryKey[2];
  const productType = queryKey[3];

  const response = await getAPI(
    `${PRODUCT_DETAILS.productName}/${orgId}?companyName=${companyName}&productType=${productType}&search=`
  );
  return response.data;
};
