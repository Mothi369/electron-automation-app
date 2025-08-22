import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { authProvider } from "../../services/Auth/authProvider";
import { ERRORS } from "../../utils/constants";
import { ZForgotPassword, forgotPasswordSchema } from "../../utils/schema";

import style from "./forgotPassword.module.scss";
import InputError from "@/components/shared/errors/InputError";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { isSubmitting, errors },
  } = useForm<ZForgotPassword>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit: SubmitHandler<ZForgotPassword> = async (data) => {
    try {
      const response = await authProvider.forgotPassword(data.email);

      navigate(`/forgot_password/verify/${response.data.validationId}`, {
        replace: true,
      });
    } catch (error: any) {
      console.log(ERRORS[500]);
      setError("root", { message: ERRORS[500] });
    }
  };

  return (
    <section className={style.forgot_password_page_section}>
      <h1>Forgot Password</h1>
      <p>Enter your email to verify</p>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className={style.forgot_password_form}
        method="post"
      >
        <div className={style.fp_ic}>
          <input {...register("email")} name="email" placeholder="Email" />
          <InputError error={errors.email?.message} />
        </div>
        <div className={style.fp_bc}>
          <button className={style.forgot_password_submit} type="submit">
            {isSubmitting ? "Verifying..." : "Continue"}
          </button>
          <InputError error={errors.root?.message} />
        </div>
      </form>
    </section>
  );
}
