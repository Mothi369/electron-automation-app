import { LoaderFunctionArgs, redirect } from "react-router-dom";

import { COOKIE_KEY_AT } from "../../utils/constants";
import { sessionProvider } from "../../utils/methods";

function redirectToLogin(request: Request) {
  const params = new URLSearchParams();
  params.set("from", new URL(request.url).pathname);
  return redirect("/login?" + params.toString());
}

export default async function landingLoader({ request }: LoaderFunctionArgs) {
  const accessToken = sessionProvider.getSession(COOKIE_KEY_AT) as unknown as {
    token: string;
  };

  if (!accessToken?.token) {
    return redirectToLogin(request);
  }

  return null;
}
