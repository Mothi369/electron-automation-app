import useModal from "@/hooks/UseModal";
import EditIcon from "../../../assets/svgs/edit_icon.svg";
import PEIcon from "../../../assets/svgs/password_edit_icon.svg";
import ProfileEditForm from "./ProfileEditForm";
import ProfileChangePassword from "./ProfileChangePassword";

export default function ProfileActions() {
  const {
    open: isOpenEdit,
    openModal: openEdit,
    closeModal: closeEdit,
  } = useModal();
  const {
    open: isOpenEditPassword,
    openModal: openPasswordEdit,
    closeModal: closePasswordEdit,
  } = useModal();

  return (
    <>
      <button onClick={openEdit}>
        <img role="presentation" src={EditIcon} alt="e" />
      </button>

      <button onClick={openPasswordEdit}>
        <img role="presentation" src={PEIcon} alt="psw" />
        Change Password
      </button>

      {isOpenEdit && (
        <ProfileEditForm isOpen={isOpenEdit} onClose={closeEdit} />
      )}
      {isOpenEditPassword && (
        <ProfileChangePassword
          isOpen={isOpenEditPassword}
          onClose={closePasswordEdit}
        />
      )}
    </>
  );
}
