import { zodResolver } from "@hookform/resolvers/zod";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { IconButton } from "@mui/material";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import style from "@pages/SignUp/signUp.module.scss";
import { authProvider } from "../../services/Auth/authProvider";
import { ERRORS } from "../../utils/constants";
import { ZSignUp, signUpSchema } from "../../utils/schema";
import InputError from "../shared/errors/InputError";
import { AUTH_ROUTES } from "@/browserRoutes/Routes/authRoutes";

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { isSubmitting, errors },
  } = useForm<ZSignUp>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit: SubmitHandler<ZSignUp> = async (data) => {
    try {
      const response = await authProvider.signup(
        data.username,
        data.email,
        data.confirmPassword
      );

      if (response.code !== 200) {
        setError("root", { message: response?.errors });
        return;
      }
      navigate(AUTH_ROUTES.LOGIN, {
        replace: true,
      });
    } catch (error) {
      setError("root", { message: ERRORS[500] });
      return;
    }
  };

  return (
    <form
      className={style.sign_up_form}
      method="post"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className={style.s_input_container}>
        <div className={style.signup_input_field}>
          <input
            {...register("username")}
            type="text"
            name="username"
            placeholder="Enter your name"
          />
        </div>
        <InputError error={errors.username?.message} />
      </div>
      <div className={style.s_input_container}>
        <div className={style.signup_input_field}>
          <input
            {...register("email")}
            type="text"
            name="email"
            placeholder="Enter your email"
          />
        </div>
        <InputError error={errors.email?.message} />
      </div>
      <div className={style.sign_up_form_actions}>
        <div className={style.sign_up_form_actions_i}>
          <div className={style.signup_input_field}>
            <input
              {...register("password")}
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
            />
            <IconButton
              className={style.signup_show_hide_btn}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            </IconButton>
          </div>
          <div className={style.signup_input_field}>
            <input
              {...register("confirmPassword")}
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Re-enter password"
            />
            <IconButton
              className={style.login_show_hide_btn}
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            </IconButton>
          </div>
        </div>
        <InputError
          error={errors.password?.message || errors.confirmPassword?.message}
        />
      </div>
      <div className={style.s_button_container}>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing up..." : "Sign Up"}
        </button>
        <InputError error={errors.root?.message} />
      </div>
    </form>
  );
}
