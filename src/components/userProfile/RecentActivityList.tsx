import useLogs from "@/hooks/useLogs";
import style from "@pages/UserProfile/userProfile.module.scss";
import RecentActivityItem from "./RecentActivityItem";
import Skeleton from "../shared/Skeleton/Skeleton";


export default function RecentActivityList() {
  const { recentActivity, fetchingRecentActivity, logDates } = useLogs();

  return (
    <div className={style.user_profile_recent_list}>
      <Skeleton
        height={62}
        loading={fetchingRecentActivity}
        render={
          <>
            {Array.isArray(logDates) &&
              logDates?.map((item, index) => (
                <RecentActivityItem data={recentActivity[item]} key={index} />
              ))}
            {!logDates || (!logDates?.length && <h4>No records available</h4>)}
          </>
        }
      />
    </div>
  );
}
