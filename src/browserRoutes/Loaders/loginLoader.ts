import { clearUserSession } from "../../utils/methods";

export default async function loginLoader() {
  clearUserSession();
  return null;
}
