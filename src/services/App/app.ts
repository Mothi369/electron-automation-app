import { sessionProvider } from "../../utils/methods";
import { AUTH, USER } from "../genericPaths";
import { getAPI, postAPI } from "../genericRequests";

export async function me() {
  const session = sessionProvider.getSession();
  if (session) {
    const response = await getAPI(AUTH.me);
    return response;
  }
}
interface IPreference {
  selectedBusiness: string | null;
}
export async function savePreferences(data: IPreference) {
  const response = await postAPI(`${USER.savePreferences}`, data);
  return response;
}
