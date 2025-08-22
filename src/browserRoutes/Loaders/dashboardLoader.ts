import { LoaderFunctionArgs, redirect } from "react-router-dom";

import { COOKIE_KEY_AT, ROLES_TYPE, SESSION_KEY } from "../../utils/constants";
import { sessionProvider } from "../../utils/methods";

function redirectToLogin(request: Request) {
  const params = new URLSearchParams();
  params.set("from", new URL(request.url).pathname);
  return redirect("/login?" + params.toString());
}

export default async function dashboardLoader({ request }: LoaderFunctionArgs) {
  const accessToken = sessionProvider.getSession(COOKIE_KEY_AT) as unknown as {
    token: string;
  };

  const { role } = sessionProvider.getSession(SESSION_KEY) as unknown as {
    role: string;
  };

  switch (role) {
    case ROLES_TYPE.EXCISE:
      return redirect("/excise-dashboard");
    case ROLES_TYPE.VAT:
      return redirect("/vat");
    case ROLES_TYPE.PORTAL:
      break;
    default:
      return redirectToLogin(request);
  }

  if (!accessToken?.token) {
    return redirectToLogin(request);
  }

  return null;
}
