import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import style from "./login.module.scss";
import LoginForm from "@/components/login/LoginForm";

export default function Login() {
  const queryClient = useQueryClient();
  useEffect(() => {
    queryClient.clear();
  }, [queryClient]);

  return (
    <section className={style.login_page_section}>
      <h1>Login</h1>
      <p>Enter your email and password to Sign In</p>
      <LoginForm />
      {/* <div className={style.login_sso_section}>
        <Sso />
      </div> */}
    </section>
  );
}
