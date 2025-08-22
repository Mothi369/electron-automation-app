import { zodResolver } from "@hookform/resolvers/zod";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { IconButton, Modal } from "@mui/material";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { NavLink } from "react-router-dom";

import { AUTH_ROUTES } from "@/browserRoutes/Routes/authRoutes";
import style from "@pages/UserProfile/userProfile.module.scss";
import UserIcon from "../../../assets/svgs/user_icon.svg";
import { authProvider } from "../../services/Auth/authProvider";
import { ERRORS, MESSAGE } from "../../utils/constants";
import {
  ZResetPasswordSchema,
  resetPasswordSchema,
} from "../../utils/schema";
import AlertBar, { useAlert } from "../shared/AlertBar/AlertBar";
import InputError from "../shared/errors/InputError";

export interface IProfileModelProps {
  isOpen: boolean;
  onClose: () => void;
}
export default function ProfileChangePassword(props: IProfileModelProps) {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const {
    open: alertIsOpen,
    onClose: onAlertClose,
    onOpen: onAlertOpen,
    onConfig,
    config,
  } = useAlert();
  const { isOpen, onClose } = props;
  const {
    register,
    handleSubmit,
    setError,
    formState: { isSubmitting, errors },
  } = useForm<ZResetPasswordSchema>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit: SubmitHandler<ZResetPasswordSchema> = async (data) => {
    try {
      await authProvider.changePassword(
        data.currentPassword,
        data.confirmPassword
      );
      onAlertOpen();
      onConfig({
        severity: "success",
        title: MESSAGE.AUTH.SuccessSavePass,
      });
    } catch (error) {
      setError("root", { message: ERRORS[500] });
    }
  };

  function onAlertContinue() {
    onClose();
  }

  return (
    <>
      <Modal open={isOpen} onClose={onClose} aria-labelledby="edit profile">
        <section className={style.user_profile_form_container}>
          <h2 className={style.user_profile_password}>Change Password</h2>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className={style.user_profile_form}
          >
            <div className={style.user_profile_form_inputs}>
              <div className={style.user_profile_form_current_password}>
                <div className={style.uf_input_c}>
                  <div className={style.uf_inputs}>
                    <img src={UserIcon} alt="i" role="presentation" />
                    <input
                      {...register("currentPassword")}
                      type={showCurrentPassword ? "text" : "password"}
                      name="currentPassword"
                      placeholder="Current Password"
                    />
                    <IconButton
                      className={style.uf_show_hide_btn}
                      onClick={() =>
                        setShowCurrentPassword(!showCurrentPassword)
                      }
                    >
                      {showCurrentPassword ? (
                        <VisibilityOffIcon />
                      ) : (
                        <VisibilityIcon />
                      )}
                    </IconButton>
                  </div>
                  <InputError error={errors.currentPassword?.message} />
                </div>
                <NavLink
                  className={style.user_profile_forgot_link}
                  to={AUTH_ROUTES.FORGOT}
                >
                  Forgot Password?
                </NavLink>
              </div>
              <div className={style.uf_input_c}>
                <div className={style.uf_inputs}>
                  <img src={UserIcon} alt="i" role="presentation" />
                  <input
                    {...register("password")}
                    type={showNewPassword ? "text" : "password"}
                    name="password"
                    placeholder="New Password"
                  />
                  <IconButton
                    className={style.uf_show_hide_btn}
                    onClick={() => setShowNewPassword(!showNewPassword)}
                  >
                    {showNewPassword ? (
                      <VisibilityOffIcon />
                    ) : (
                      <VisibilityIcon />
                    )}
                  </IconButton>
                </div>
                <InputError error={errors?.password?.message} />
              </div>
              <div className={style.uf_input_c}>
                <div className={style.uf_inputs}>
                  <img src={UserIcon} alt="i" role="presentation" />
                  <input
                    {...register("confirmPassword")}
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm New Password"
                  />
                  <IconButton
                    className={style.uf_show_hide_btn}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <VisibilityOffIcon />
                    ) : (
                      <VisibilityIcon />
                    )}
                  </IconButton>
                </div>
                <InputError error={errors?.confirmPassword?.message} />
              </div>
              <div className={style.uf_button}>
                <button
                  className={style.user_profile_edit_psw_submit}
                  type="submit"
                >
                  {isSubmitting ? "Saving..." : "Save Changes"}
                </button>
                <InputError error={errors?.root?.message} />
              </div>
              <div className={`${style.uf_button} ${style.uf_button_mobile}`}>
                <button
                  onClick={onClose}
                  className={style.user_profile_edit_submit}
                  type="button"
                >
                  {"Close"}
                </button>
              </div>
            </div>
          </form>
        </section>
      </Modal>
      <AlertBar
        open={alertIsOpen}
        onClose={onAlertClose}
        config={config}
        onClick={onAlertContinue}
      />
    </>
  );
}
