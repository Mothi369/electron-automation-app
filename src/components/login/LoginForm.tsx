import { zodResolver } from "@hookform/resolvers/zod";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { IconButton } from "@mui/material";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import style from "../../pages/Login/login.module.scss";
import { authProvider } from "../../services/Auth/authProvider";
import { IAxiosError } from "../../services/genericRequests";
import {
  COOKIE_KEY_AT,
  COOKIE_KEY_RT,
  ERRORS,
  ROLES_TYPE,
} from "../../utils/constants";
import { sessionProvider } from "../../utils/methods";
import { ZLogin, loginSchema } from "../../utils/schema";
import InputError from "../shared/errors/InputError";
import SlideToggle from "../shared/SlideCheck/SlideToggle";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [, setSearchParams] = useSearchParams();
  const params = new URLSearchParams(location.search);
  const from = params.get("from") || "/";

  const {
    register,
    handleSubmit,
    setError,
    formState: { isSubmitting, errors },
  } = useForm<ZLogin>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit: SubmitHandler<ZLogin> = async (data, event) => {
    const formData = new FormData(event?.target);
    const rememberME = formData.get("remember me") as string | null;
    const redirectFrom = formData.get("redirectTo") as string | null;
    const rf = redirectFrom?.split("/").join("") as string;

    try {
      const response = await authProvider.login(data.username, data.password);
      const role = response?.data?.user?.role;
      if (rememberME) {
        authProvider.remember();
      }

      if (
        role !== ROLES_TYPE.VAT &&
        role !== ROLES_TYPE.EXCISE &&
        role !== ROLES_TYPE.PORTAL
      ) {
        setError("root", { message: ERRORS[401] });
        return;
      }

      setSearchParams(`redirectFrom=${redirectFrom}`);
      authProvider.syncAuthProvider();

      sessionProvider.appendSession(COOKIE_KEY_AT, {
        token: response?.data?.token,
      });
      sessionProvider.appendSession(COOKIE_KEY_RT, {
        refreshToken: response?.data?.refreshToken,
      });
      if (
        role === ROLES_TYPE.PORTAL &&
        response?.data?.user?.businesses?.length
      ) {
        sessionProvider.saveSession({
          preferences: {
            selectedBusiness: response?.data?.user?.businesses[0],
          },
        });
      }

      const accessToken = sessionProvider.getSession(
        COOKIE_KEY_AT
      ) as unknown as {
        token: string;
      };
      if (accessToken)
        navigate(
          rf ? redirectFrom || "/excise-dashboard" : "/excise-dashboard"
        );
    } catch (error: unknown) {
      if ((error as IAxiosError)?.response?.data?.message) {
        setError("root", {
          message: (error as IAxiosError)?.response?.data?.message,
        });
        return;
      }
      setError("root", { message: ERRORS[500] });
    }
  };

  return (
    <form
      className={style.login_form}
      method="post"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className={style.login_direct_child_c}>
        <div className={style.login_input_field}>
          <input
            {...register("username")}
            name="username"
            autoComplete="username"
            placeholder="Email"
          />
        </div>
        <InputError error={errors.username?.message} />
      </div>
      <div className={style.login_direct_child_c}>
        <div className={style.login_input_field}>
          <input
            {...register("password")}
            type={showPassword ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            placeholder="Current password"
          />
          <IconButton
            className={style.login_show_hide_btn}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
          </IconButton>
        </div>
        <InputError error={errors.password?.message} />
      </div>
      <input type="hidden" name="redirectTo" value={from} />
      <div className={style.login_form_actions}>
        <label htmlFor="remember_me">
          <SlideToggle
            name="remember me"
            id="remember_me"
            onChange={() => {}}
          />
          <span>Remember me</span>
        </label>
        {/*   <Link to={"/forgot_password"}>Forgot Password?</Link> */}
      </div>
      <div className={style.login_direct_child_c}>
        <button type="submit">
          {isSubmitting ? "logging in..." : "Login"}
        </button>
        <InputError error={errors.root?.message} />
      </div>
    </form>
  );
}
