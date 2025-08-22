import Frame from "@assets/images/Frame.png";
import style from "@pages/UserProfile/userProfile.module.scss";

import DotIcon from "../../../assets/svgs/dot2.svg";
import { formaLogsDate, getTimeDifference } from "../../utils/methods";
interface Logdata {
  _id: string;
  explanation: string;
  updatedAt: string;
  status: string;
}

interface RecentActivitydataProps {
  data: Logdata | any;
}

export default function RecentActivityItem({ data }: RecentActivitydataProps) {
  return (
    <>
      {data ? (
        <div key={data._id} className={style.user_profile_recent_data}>
          <div className={style.dot_icon}>
            <img src={DotIcon} alt="*" role="presentation" />
          </div>
          <div className={style.image_container}>
            <img src={Frame} alt="frame" role="presentation" />
          </div>
          <div className={style.recent_data_info}>
            <div className={style.recent_data_header}>
              <p>{data.status}</p>
              <span>
                {`${formaLogsDate(data.updatedAt)} ${getTimeDifference(
                  data.updatedAt
                )}`}
              </span>
            </div>

            <div className={style.recent_data_explanation}>
              <p>{data.explanation}</p>
            </div>
          </div>
        </div>
      ) : (
        <h4>No records available</h4>
      )}
    </>
  );
}
