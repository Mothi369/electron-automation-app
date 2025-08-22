import { authProvider } from "@/services/Auth/authProvider";
import { sessionProvider } from "../../utils/methods";
import { EXCISE } from "../genericPaths";
import { deleteAPI, getAPI, postAPI } from "../genericRequests";


export async function getExcises(page: any) {
  const session = sessionProvider.getSession();
  const orgId = session?.organisation._id;

  let queryParams = "";
  if (page) {
    queryParams += `${queryParams ? "&" : "?"}page=${page}`;
  } else {
    queryParams = "";
  }

  queryParams += `${queryParams ? "&" : "?"}size=10`;
  const response = await getAPI(`${EXCISE.exciseList}/${orgId}${queryParams}`);
  //console.log("Get all excises:", response.data);
  return response;
}

export async function getFiledExcises(page: any) {
  const session = sessionProvider.getSession();
  const orgId = session?.organisation._id;

  let queryParams = '';
  if (page) {
    queryParams += `${queryParams ? '&' : '?'}page=${page}`;
  } else {
    queryParams = '';
  }

  queryParams += `${queryParams ? '&' : '?'}size=10`;
  const response = await getAPI(`${EXCISE.filedExciseList}/${orgId}${queryParams}`);
  //console.log("Get all excises:", response.data);
  return response;
}

export async function deleteExciseForm(exciseId: any) {
  const response = await deleteAPI(`${EXCISE.deleteExcise}/${exciseId}`);

  console.log("Delete excise draft:", response.data);
  return response.data;
}

export async function fileExciseToFTA(exciseId: any) {
  const organisationId = authProvider?.userAuth?.organisation?._id;
  const payload = {
    ...exciseId,
  };
  const response = await postAPI(
    `${EXCISE.fileToFTA}/${organisationId}`,
    payload
  );
  console.log("File excise to FTA:", response.data);
  return response.data;
}
