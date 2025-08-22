import { UseQueryResult, useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

import { me } from "../services/App/app";
import { ILocalStorage, sessionProvider } from "../utils/methods";

export default function useMe({ refetch = false }: { refetch?: boolean }) {
  const isDataAvailable = useQuery({
    queryKey: ["me"],
    enabled: false,
  }).data;

  const { data }: UseQueryResult<ILocalStorage> = useQuery({
    queryKey: ["me"],
    enabled: !refetch ? true : !isDataAvailable,
    queryFn: () => me(),
  });

  useEffect(() => {
    if (data) {
      sessionProvider.saveSession(data);
    }
  }, [data]);
}
