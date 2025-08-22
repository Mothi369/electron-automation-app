import { sessionProvider } from "../../utils/methods";
import { BUSINESS } from "../genericPaths";
import { getAPI } from "../genericRequests";

export async function getPieChartData(
  fromDate: string,
  toDate: string,
  type: "ewaybills" | "invoices" | "all"
) {
  const session = sessionProvider.getSession();

  let queryParams = "";

  if (fromDate && toDate) {
    queryParams = `?startDate=${fromDate}&&endDate=${toDate}`;
  } else if (fromDate) {
    queryParams = `?startDate=${fromDate}`;
  } else if (toDate) {
    queryParams = `?to=${toDate}`;
  } else {
    queryParams = "";
  }
  const types = {
    ewaybills: BUSINESS.pieChart.ewaybills,
    invoices: BUSINESS.pieChart.invoice,
    all: BUSINESS.pieChart.all,
  };

  const response = await getAPI(
    `${BUSINESS.pieChart.base}/${session?.preferences?.selectedBusiness}/${types[type]}${queryParams}`
  );
  return response;
}
