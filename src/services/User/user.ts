import { sessionProvider } from "../../utils/methods";
import { USER } from "../genericPaths";
import { deleteAPI, getAPI, postAPI, putAPI } from "../genericRequests";

export interface IEditUser {
  firstName: string;
  lastName: string;
  phone: string | null;
  address: string;
}

export async function getUser() {
  const session = sessionProvider.getSession();
  if (session) {
    const response = await getAPI(`${USER.base}/${session?._id}`);
    return response;
  }
}

export async function editUser(data: IEditUser) {
  const session = sessionProvider.getSession();
  if (session) {
    const response = await putAPI(`${USER.base}/${session._id}`, data);
    return response;
  }
}

export async function uploadUserImage(formData: FormData) {
  const response = await postAPI(USER.uploadProfile, formData);
  return response;
}

export async function removeProfileImage(image: string) {
  const imageId = image;
  const response = await deleteAPI(`${USER.deleteProfile}/${imageId}`);
  return response;
}
