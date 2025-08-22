import { Link } from "react-router-dom";

import style from "./signUp.module.scss";
import SignUpForm from "@/components/signUp/SignUpForm";

export default function SignUp() {
  return (
    <section className={style.sign_up_page_section}>
      <h1>Sign Up</h1>
      <p>Enter your email and password to Sign In</p>
      <SignUpForm />
      {/* <div className={style.sign_up_sso_section}>
        <Sso />
      </div> */}
      <div className={style.sign_up_page_footer}>
        <p>Already have an account? </p>
        <Link to={"/login"}>Login</Link>
      </div>
    </section>
  );
}
