import ProfileCard from "@/components/userProfile/ProfileCard";
import style from "./userProfile.module.scss";
import ProfileActions from "@/components/userProfile/ProfileActions";

export default function UserProfile() {
  return (
    <section className={style.user_profile_page}>
      <div className={style.user_profile_heading}>
       
      </div>
      <div className={style.user_profile_info_container}>
        <div className={style.user_profile_info}>
          <ProfileCard />
        </div>
        <div className={style.user_profile_actions}>
          <ProfileActions />
        </div>
      </div>
    
    </section>
  );
}
