import useUserData from "@/hooks/useUserData";
import style from "@pages/UserProfile/userProfile.module.scss";
import HomeIcon from "../../../assets/svgs/home_icon.svg";
import LockIcon from "../../../assets/svgs/lock_icon.svg";
import PhoneIcon from "../../../assets/svgs/phone_icon.svg";
import { convertUTCtoLocal, getInitials } from "../../utils/methods";
import Skeleton from "../shared/Skeleton/Skeleton";

export default function ProfileCard() {
  const { data, isLoading } = useUserData({});

  return (
    <>
      <div className={style.user_profile_image}>
        <Skeleton
          loading={isLoading}
          render={
            data?.data.profileImage ? (
              <img src={data?.data.profileImage || ""} alt="U" />
            ) : (
              <span>
                {data?.data?.firstName
                  ? getInitials(
                      `${data?.data.firstName ?? ""} ${
                        data?.data.lastName ?? ""
                      }`
                    )
                  : data?.data?.username?.split("")?.[0]?.toUpperCase() ??
                    "You"}
              </span>
            )
          }
        />
      </div>
      <div className={style.user_profile_info_meta}>
        <h3>
          <Skeleton
            render={
              data?.data.firstName
                ? `${data?.data.firstName} ${data?.data.lastName}`
                : data?.data.username
            }
            height={36}
            loading={isLoading}
          />
        </h3>
        <p>
          <Skeleton
            render={data?.data.email ?? "N.A"}
            height={21}
            loading={isLoading}
          />
        </p>
        <div>
          <img src={PhoneIcon} alt="p" />
          <span>
            <Skeleton
              render={data?.data.phone ?? "N.A"}
              height={26}
              loading={isLoading}
            />
          </span>
        </div>
        <div>
          <img src={HomeIcon} alt="a" />
          <span>
            <Skeleton
              render={data?.data.address ?? "N.A"}
              height={21}
              loading={isLoading}
            />
          </span>
        </div>
        <div>
          <img src={LockIcon} alt="l" />
          <span className={style.uf_last_login}>
            Last Login:{" "}
            <span>
              {data?.data.lastLogin
                ? convertUTCtoLocal(data?.data.lastLogin)
                : "N/A"}
            </span>
          </span>
        </div>
      </div>
    </>
  );
}
