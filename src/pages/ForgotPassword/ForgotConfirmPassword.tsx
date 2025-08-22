import { zodResolver } from "@hookform/resolvers/zod";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { IconButton } from "@mui/material";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { Form, useNavigate, useParams } from "react-router-dom";
import { authProvider } from "../../services/Auth/authProvider";
import { confirmPasswordSchema, ZConfirmPassword } from "../../utils/schema";

import style from "./forgotPassword.module.scss";
import InputError from "@/components/shared/errors/InputError";

export default function ForgotConfirmPassword() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);
  const navigate = useNavigate();
  const { validationId } = useParams();

  const {
    register,
    handleSubmit,
    setError,
    formState: { isSubmitting, errors },
  } = useForm<ZConfirmPassword>({
    resolver: zodResolver(confirmPasswordSchema),
  });
  const onSubmit: SubmitHandler<ZConfirmPassword> = async (data) => {
    if (validationId) {
      try {
        const response = await authProvider.confirm(
          data.confirmPassword,
          validationId
        );
        if (response.code !== 200) {
          setError("root", { message: response.errors });
          return;
        }
        navigate("/login", { replace: true });
      } catch (error) {
        setError("root", { message: "network error" });
      }
    }
  };

  return (
    <section className={style.forgot_password_page_section}>
      <h1>Create new Password</h1>
      <p>Reset your password to login</p>
      <Form
        onSubmit={handleSubmit(onSubmit)}
        className={style.forgot_password_form}
        method="post"
      >
        <div className={style.fp_ic}>
          <div className={style.fp_icp}>
            <input
              {...register("password")}
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="New Password"
            />
            <IconButton
              className={style.signup_show_hide_btn}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            </IconButton>
          </div>
          <InputError error={errors.password?.message} />
        </div>
        <div className={style.fp_ic}>
          <div className={style.fp_icp}>
            <input
              {...register("confirmPassword")}
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm New Password"
            />
            <IconButton
              className={style.signup_show_hide_btn}
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            </IconButton>
          </div>
          <InputError error={errors.confirmPassword?.message} />
        </div>
        <div className={style.fp_bc}>
          <button className={style.forgot_password_submit} type="submit">
            {isSubmitting ? "Saving..." : "Continue"}
          </button>
          <InputError error={errors.root?.message} />
        </div>
      </Form>
    </section>
  );
}
