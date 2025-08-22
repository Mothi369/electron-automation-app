import { LogsResponse } from "@/utils/constants";

import { createParamsURL } from "../../utils/methods";
import { getAPI, baseURL } from "../genericRequests";

export async function getUserRecentActivity(
  search: string,
  userId: string
): Promise<LogsResponse> {
  if (!userId) {
    throw new Error("User ID is required");
  }

  const endpoint = `excise/profile/recent-activities/${userId}`;
  const queryParams = createParamsURL({ search });

  const fullUrl = `${baseURL}${endpoint}${queryParams}`;

  const response = await getAPI(fullUrl);
  return response as LogsResponse;
}
