import useFeatures from "@/hooks/useFeatures";
import style from "@pages/UserProfile/userProfile.module.scss";
import FilterIcon from "../../../assets/svgs/filter_icon.svg";
import { logsEnums } from "../../utils/constants";
import { safeJSONParse } from "@/utils/methods";
import Search from "../shared/Search/Search";
import RecentActivityList from "./RecentActivityList";

export function getLogsMataDetails(data: any) {
  const jsonString = data?.action_meta;
  const action = data?.action;
  const type = data?.type;
  const user = data?.user?.[0] ?? {};
  const invoice = data?.invoice?.[0];
  const ebill = data?.ewb?.[0];

  const jsonMeta = jsonString !== "..." ? safeJSONParse(jsonString) : "N/A";
  const keys = Object.keys(jsonMeta);

  const meta = {
    USER: {
      created: (
        <>
          Created a user <span>@{user?.email}</span>
        </>
      ),
      suspended: (
        <>
          Suspended a user <span>@{user?.email}</span>
        </>
      ),
      updated: (
        <>
          {`Edited personal information (${keys.join(" , ")}) in ${
            logsEnums[type]
          } settings.`}
        </>
      ),
    },
    INVOICE: {
      created: (
        <>
          Created an Invoice <span>#{invoice?._id}</span>
        </>
      ),
      validated: (
        <>
          Validated an Invoice <span>#{invoice?._id}</span>
        </>
      ),
      generated: (
        <>
          Generated an Invoice <span>#{invoice?._id}</span>
        </>
      ),
    },
    EWBILL: {
      created: (
        <>
          Created an E-Waybill <span>#{ebill?._id}</span>
        </>
      ),
      validated: (
        <>
          Validated an E-Waybill <span>#{ebill?._id}</span>
        </>
      ),
      generated: (
        <>
          Generated an E-Waybill <span>#{ebill?._id}</span>
        </>
      ),
      deleted: (
        <>
          Canceled an E-Waybill <span>#{ebill?._id}</span>
        </>
      ),
    },
    BUSINESS: {
      created: `Created a Business`,
      deleted: "Removed a business",
    },
  } as { [key: string]: { [key: string]: any } };

  if (!jsonString) {
    return "";
  }

  return meta[type]?.[action];
}

export default function RecentActivity() {
  const { onSearch, sv } = useFeatures();

  return (
    <>
      <div className={style.user_profile_recent_heading}>
        <h3>Recent Activity</h3>
        <div className={style.user_profile_recent_action}>
          <button>
            <img src={FilterIcon} alt="f" role="presentation" />
          </button>
          <Search
            defaultValue={sv ?? ""}
            onSubmit={onSearch}
            placeholder="Search Activity"
          />
        </div>
      </div>
      <RecentActivityList />
    </>
  );
}
