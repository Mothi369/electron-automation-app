import { PRODUCT_DETAILS } from "@/services/genericPaths";

import { sessionProvider } from "@/utils/methods";
import { deleteAPI, getAPI, patchAPI, postAPI } from "../genericRequests";

export interface IAddProduct {
  companyName: string;
  productName: string;
  productType: string;
  trn: number;
}

export async function addBusiness(data: IAddProduct) {
  const session = sessionProvider.getSession();
  const orgId = session?.organisation._id;
  const response = await postAPI(
    `${PRODUCT_DETAILS.businessList}/${orgId}`,
    data
  );

  return response;
}

export async function addProduct(data: IAddProduct) {
  const session = sessionProvider.getSession();
  const orgId = session?.organisation._id;
  const response = await postAPI(
    `${PRODUCT_DETAILS.manageProduct}/${orgId}`,
    data
  );

  return response;
}

export async function getProductList(page: any, businessId: string) {
  let queryParams = "";
  if (page) {
    queryParams += `${queryParams ? "&" : "?"}page=${page}`;
  } else {
    queryParams = "";
  }

  queryParams += `${queryParams ? "&" : "?"}size=10`;
  const response = await getAPI(
    `${PRODUCT_DETAILS.manageProduct}/${businessId}${queryParams}`
  );

  return response;
}

export async function getBusinessList(page: string) {
  const session = sessionProvider.getSession();
  const orgId = session?.organisation._id;
  let queryParams = "";
  if (page) {
    queryParams += `${queryParams ? "&" : "?"}page=${page}`;
  } else {
    queryParams = "";
  }

  queryParams += `${queryParams ? "&" : "?"}size=10`;
  const response = await getAPI(
    `${PRODUCT_DETAILS.businessList}/${orgId}${queryParams}`
  );

  return response;
}

export async function deleteProduct(productId: any) {
  const response = await deleteAPI(
    `${PRODUCT_DETAILS.manageProduct}/${productId}`
  );

  return response.data;
}

export async function updateProduct(payload: any) {
  const { productId, updateInfo } = payload;

  const response = await patchAPI(
    `${PRODUCT_DETAILS.manageProduct}/${productId}`,
    updateInfo
  );

  return response.data;
}
