import { authProvider } from "@/services/Auth/authProvider";
import { MANAGE_EXCISE } from "@/services/genericPaths";
import { getAPI, postAPI } from "@/services/genericRequests";

export async function uploadExciseTemplate(payload: any) {
  const { queryString, formData } = payload;
  const organisationId = authProvider?.userAuth?.organisation?._id;

  const response = await postAPI(
    `${MANAGE_EXCISE.uploadTemplate}/${organisationId}?${queryString}`,
    formData
  );
  return response;
}

export async function saveTemplateDetails(data: any) {
  const organisationId = authProvider?.userAuth?.organisation?._id;

  const payload = {
    ...data?.data,
  };
  const response = await postAPI(
    `${MANAGE_EXCISE.saveAsDraft}/${organisationId}`,
    payload
  );
  return response;
}

export async function updateTemplateDetails(data: any, exciseId: any) {
  const response = await postAPI(
    `${MANAGE_EXCISE.updateDraft}/${exciseId}`,
    data
  );
  return response;
}
export async function fetchExciseForms() {
  const response = await getAPI(`${MANAGE_EXCISE?.exciseFormList}`);
  return response.data;
}
export const fetchExciseFormPreview = async (exciseFormType: string) => {
  const response = await getAPI(
    `${MANAGE_EXCISE?.formPreview}?formType=${exciseFormType}`
  );
  console.log("response", response);
  return response;
};
