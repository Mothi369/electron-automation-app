import {
  UseQueryResult,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { useAlert } from "@/components/shared/AlertBar/AlertBar";
import { IPaginationData } from "@/components/shared/Table/Table";
import {
  deleteExciseForm,
  fileExciseToFTA,
  getExcises,
} from "@/services/ExciseModule/ExciseServices";
import { formatTimestamp } from "@/utils/methods";

export default function useExcise({ refetch = true }: { refetch?: boolean }) {
  const [data, setData] = useState<any>([]);
  const [searchParam] = useSearchParams();
  const alert = useAlert();
  const page = searchParam.get("page");
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const settle = () => {
    let refetch = null;
    if (refetch) {
      clearTimeout(refetch);
    }
    refetch = setTimeout(() => {
      queryClient.invalidateQueries({
        queryKey: ["excises", page],
        refetchType: "all",
      });
    }, 3000);
  };

  const isDataAvailable = !!queryClient.getQueryData(["excises", page]);

  const { data: excise, isLoading: fetching }: UseQueryResult<any> = useQuery({
    queryKey: ["excises", page],
    enabled: refetch || !isDataAvailable,
    queryFn: () => getExcises(page || "1"),
  });

  const pagination = excise?.page as IPaginationData | undefined;

  useEffect(() => {
    setData(excise?.data);
  }, [excise]);

  const { mutateAsync: deleteDraftFn } = useMutation({
    mutationFn: (exciseId) => deleteExciseForm(exciseId),
  });

  const { mutateAsync: fileToFTA } = useMutation({
    mutationFn: (exciseId: any) => fileExciseToFTA(exciseId),
    onSuccess: () => {
      alert.onOpen();
      alert.onConfig({
        severity: "loading",
        delay: 3000,
        title: "Filing Excise to FTA",
        titleTwo: "Please wait while we update the queue",
        onContinueMain: () => navigate(`/excise-dashboard/view-all-excises`),
      });
      settle();
    },
  });

  const rowData = useMemo(() => {
    return (
      Array.isArray(data) &&
      data?.map((item: any) => ({
        ...item,
        id: item?._id,
        createdOn: formatTimestamp(item?.createdOn),
      }))
    );
  }, [data]);

  return {
    data: rowData,
    fetching,
    alert,
    pagination,
    deleteDraftFn,
    fileToFTA,
  };
}
