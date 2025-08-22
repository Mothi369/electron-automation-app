import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { authProvider } from "../../services/Auth/authProvider";
import { ERRORS } from "../../utils/constants";
import { ZVerifyOtp, verifyOtpSchema } from "../../utils/schema";

import style from "./forgotPassword.module.scss";
import InputError from "@/components/shared/errors/InputError";

export default function ForgotPasswordVerify() {
  const navigate = useNavigate();
  const { validationId } = useParams();

  const {
    register,
    handleSubmit,
    setError,
    formState: { isSubmitting, errors },
  } = useForm<ZVerifyOtp>({
    resolver: zodResolver(verifyOtpSchema),
  });

  const onSubmit: SubmitHandler<ZVerifyOtp> = async (data) => {
    if (validationId) {
      try {
        const response = await authProvider.verifyOtp(data.otp, validationId);
        if (response.code === 200) {
          navigate(`/forgot_password/confirm_password/${validationId}`, {
            replace: true,
          });
        } else {
          setError("otp", { message: "Incorrect OTP, please retry" });
        }
      } catch (error) {
        setError("otp", { message: ERRORS[500] });
      }
    }
  };

  return (
    <section className={style.forgot_password_page_section}>
      <h1>Verify OTP</h1>
      <p>Enter your one time password to verify</p>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className={style.forgot_password_form}
        method="post"
      >
        <div className={style.fp_ic}>
          <input
            {...register("otp")}
            name="otp"
            placeholder="Enter One Time password"
          />
          <InputError error={errors.otp?.message} />
        </div>
        <div className={style.fp_bc}>
          <button className={style.forgot_password_submit} type="submit">
            {isSubmitting ? "Verifying..." : "Verify"}
          </button>
          <InputError error={errors.root?.message} />
        </div>
      </form>
    </section>
  );
}
