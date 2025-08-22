import { sessionProvider } from "../../utils/methods";
import { SUPPORT } from "../genericPaths";
import { getAPI, postAPI } from "../genericRequests";

interface supportProps {
  subject: string;
  issue: string;
  priority: string;
  senderEmail: string;
  receiverEmail: string;
}
export async function raiseSupportTicket(data: supportProps) {
  const response = await postAPI(`${SUPPORT.raiseTicket}`, data);
  return response;
}

export async function fetchTicketList(search: string) {
  const session = sessionProvider.getSession();
  const userId = session?._id;
  let queryParams = "";

  if (userId) {
    queryParams += `${queryParams ? "&" : "?"}userId=${userId}`;
  }

  if (search) {
    queryParams += `${queryParams ? "&" : "?"}search=${search}`;
  }

  const response = await getAPI(`${SUPPORT.supportTicketList}${queryParams}`);
  return response;
}
