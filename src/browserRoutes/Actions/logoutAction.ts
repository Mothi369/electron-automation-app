import { redirect } from "react-router-dom";

import { authProvider } from "../../services/Auth/authProvider";
import { clearUserSession } from "../../utils/methods";

export default async function logoutAction() {
  
  try {
    await authProvider.logout();
    clearUserSession();
  } catch (error) {
    console.log(error);
  }
  return redirect("/login");
}
