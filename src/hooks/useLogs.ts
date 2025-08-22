import { UseQueryResult, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";

import { INVOICE_QUERY_KEYS } from "@/utils/queryKeys/invoiceQueryKeys";

import { getUserRecentActivity } from "../services/Userlogs/logsServices";
import { sessionProvider } from "../utils/methods";

export interface LogItem {
  _id: string;
  explanation: string;
  updatedAt: string;
}

export interface LogsResponse {
  data: {
    [key: string]: LogItem[];
  };
}

export default function useLogs() {
  const [searchParam] = useSearchParams();
  const search = searchParam.get("search") || "";

  const session = sessionProvider.getSession();
  const userId = session?._id;

  const {
    data: ra,
    isLoading: fetchingRecentActivity,
  }: UseQueryResult<LogsResponse> = useQuery({
    queryKey: INVOICE_QUERY_KEYS.LOGS({ search, userId: userId || "" }),
    queryFn: () => {
      if (!userId) throw new Error("Missing userId for recent activities");
      return getUserRecentActivity(search, userId);
    },
    enabled: !!userId,
  });

  return {
    fetchingRecentActivity,
    logDates: Object.keys(ra?.data ?? {}),
    recentActivity: ra?.data ?? {},
  };
}
