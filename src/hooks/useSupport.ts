import {
  UseQueryResult,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { useAlert } from "@/components/shared/AlertBar/AlertBar";
import { IPaginationData } from "@/components/shared/Table/Table";

import {
  fetchTicketList,
  raiseSupportTicket,
} from "../services/Support/support";
import { MESSAGE } from "../utils/constants";
import { formatTimestamp } from "../utils/methods";

const useSupport = ({ enabled = true }: { enabled?: boolean }) => {
  const [data, setData] = useState<any>(undefined);
  const [searchParam] = useSearchParams();
  const search = searchParam.get("search");
  const queryClient = useQueryClient();
  const alert = useAlert();

  const isDataAvailable = useQuery({
    queryKey: ["SupportTicketsList", search],
    enabled: false,
  }).data;

  const { data: supportTicketsList, isLoading: fetching }: UseQueryResult<any> =
    useQuery({
      queryKey: ["SupportTicketsList", search],
      enabled: enabled ? true : !isDataAvailable,
      queryFn: () => fetchTicketList(search ?? ""),
    });

  const pagination = supportTicketsList?.data?.page as
    | IPaginationData
    | undefined;

  useEffect(() => {
    setData(supportTicketsList);
  }, [supportTicketsList]);

  function settle() {
    queryClient.invalidateQueries({
      queryKey: ["SupportTicketsList"],
      refetchType: "all",
    });
  }
  const rowData = useMemo(() => {
    return (
      Array.isArray(data?.data) &&
      data?.data?.map((item: any) => ({
        ...item,
        id: item?._id,
        subject: item?.subject,
        createdOn: formatTimestamp(item?.createdOn),
        priority: item?.priority,
        taxRegNumber: item?.taxRegNumber,
        status: item?.status,
      }))
    );
  }, [data]);

  //raise request
  const { status: supportRequestStatus, mutateAsync: raiseSupportRequest } =
    useMutation({
      mutationFn: (params: { data: any }) => raiseSupportTicket(params.data),
      onSuccess: () => {
        alert.onOpen();
        alert.onConfig({
          severity: "success",
          title: MESSAGE.SUPPORT.Sent,
          disableAutoClose: true,
        });
      },
      onError(error: any) {
        if (error?.response?.data?.errors) {
          alert.onOpen();
          alert.onConfig({
            severity: "info",
            title: error?.response?.data?.errors,
            disableAutoClose: true,
          });
        }
      },
      onSettled() {
        settle();
      },
    });

  return {
    fetching,
    supportTicketsList: rowData,
    raiseSupportRequest,
    supportRequestStatus,
    pagination,
    alert,
  };
};

export default useSupport;
