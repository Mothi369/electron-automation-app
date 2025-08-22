import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { SubmitHandler, useForm } from "react-hook-form";

import useUserData from "@/hooks/useUserData";
import style from "@pages/UserProfile/userProfile.module.scss";
import AddIcon from "../../../assets/svgs/add_icon.svg";
import HomeIcon from "../../../assets/svgs/home_icon.svg";
import PhoneIcon from "../../../assets/svgs/phone_icon.svg";
import UserIcon from "../../../assets/svgs/user_icon.svg";
import {
  IEditUser,
  editUser,
  removeProfileImage,
  uploadUserImage,
} from "../../services/User/user";
import { ERRORS } from "../../utils/constants";
import { extractIdFormatter, getInitials } from "../../utils/methods";
import { ZUserEditSchema, userEditSchema } from "../../utils/schema";

import { IProfileModelProps } from "./ProfileChangePassword";
import InputError from "../shared/errors/InputError";

export default function ProfileEditForm(props: IProfileModelProps) {
  const { isOpen, onClose } = props;
  const { data } = useUserData({ refetch: true });
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { isSubmitting, errors },
  } = useForm<ZUserEditSchema>({
    resolver: zodResolver(userEditSchema),
  });
  const selectedImage = watch("profileImage");

  const onSubmit: SubmitHandler<ZUserEditSchema> = async (data) => {
    try {
      const payload: IEditUser = {
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phoneNumber ?? null,
        address: data.address,
      };
      const image = data.profileImage;

      if (image?.length) {
        const formData = new FormData();
        formData.append("image", image[0]);
        try {
          await uploadUserImage(formData);
        } catch (error) {
          setError("profileImage", {
            message: "Failed to upload image. Please try again",
          });
        }
      }

      await editUser(payload);
      queryClient.invalidateQueries({ queryKey: ["userDetails"] });
      onClose();
    } catch (error) {
      setError("root", { message: ERRORS[500] });
    }
  };

  async function handleRemoveImage() {
    if (data?.data.profileImage) {
      try {
        await removeProfileImage(
          extractIdFormatter(data?.data.profileImage) ?? ""
        );
        queryClient.invalidateQueries({ queryKey: ["userDetails"] });
      } catch (error) {
        setError("profileImage", {
          message: "Failed to remove image. Please try again",
        });
      }
    }
  }

  return (
    <Modal open={isOpen} onClose={onClose} aria-labelledby="edit profile">
      <section className={style.user_profile_form_container}>
        <h2>Edit Details</h2>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className={style.user_profile_form}
        >
          <div className={style.user_profile_form_image}>
            {selectedImage?.length || data?.data.profileImage ? (
              <img
                src={
                  selectedImage?.length
                    ? URL?.createObjectURL(selectedImage[0])
                    : data?.data.profileImage ?? ""
                }
                alt={"user image"}
              />
            ) : (
              <span className={style.user_profile_image_alt}>
                {data?.data?.firstName
                  ? getInitials(
                      `${data?.data.firstName ?? ""} ${
                        data?.data.lastName ?? ""
                      }`
                    )
                  : data?.data?.username?.split("")?.[0]?.toUpperCase() ??
                    "You"}
              </span>
            )}
            <label htmlFor="user_profile">
              <img
                className={style.edit_icon}
                src={AddIcon}
                alt="+"
                role="presentation"
              />
            </label>
            <input
              {...register("profileImage")}
              type="file"
              hidden
              name="profileImage"
              id="user_profile"
              accept="image/*"
              capture="user"
            />
          </div>
          {data?.data?.profileImage && (
            <div className={style.user_profile_remove_image_button_container}>
              <button
                onClick={handleRemoveImage}
                type="button"
                className={style.user_profile_remove_image_button}
              >
                Remove Picture
              </button>
              <InputError error={errors.profileImage?.message} />
            </div>
          )}
          <div className={style.user_profile_form_inputs}>
            <div className={style.uf_input_c}>
              <div className={style.uf_inputs}>
                <img src={UserIcon} alt="i" role="presentation" />
                <input
                  {...register("firstName")}
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  defaultValue={data?.data.firstName ?? ""}
                />
              </div>
              <InputError error={errors.firstName?.message} />
            </div>
            <div className={style.uf_input_c}>
              <div className={style.uf_inputs}>
                <img src={UserIcon} alt="i" role="presentation" />
                <input
                  {...register("lastName")}
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  defaultValue={data?.data.lastName ?? ""}
                />
              </div>
              <InputError error={errors.lastName?.message} />
            </div>
            <div className={style.uf_input_c}>
              <div className={style.uf_inputs}>
                <img src={PhoneIcon} alt="i" role="presentation" />
                <input
                  {...register("phoneNumber")}
                  type="text"
                  name="phoneNumber"
                  placeholder="Phone Number"
                  defaultValue={data?.data.phone ?? ""}
                />
              </div>
              <InputError error={errors.phoneNumber?.message} />
            </div>
            <div className={style.uf_input_c}>
              <div className={style.uf_inputs}>
                <img src={HomeIcon} alt="i" role="presentation" />
                <input
                  {...register("address")}
                  type="text"
                  name="address"
                  placeholder="Address"
                  defaultValue={data?.data.address ?? ""}
                />
              </div>
              <InputError error={errors.address?.message} />
            </div>
            <div className={style.uf_input_c}>
              <div className={style.uf_button}>
                <button
                  className={style.user_profile_edit_submit}
                  type="submit"
                >
                  {isSubmitting ? "Saving Changes..." : "Save Changes"}
                </button>
                <InputError error={errors.root?.message} />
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
          </div>
        </form>
      </section>
    </Modal>
  );
}
