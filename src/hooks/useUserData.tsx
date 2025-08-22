import { UseQueryResult, useQuery } from "@tanstack/react-query";

import { getUser } from "../services/User/user";

interface IUserDetailsResult {
  data: {
    _id: string;
    username: string;
    email: string;
    password?: string;
    firstName: null | string;
    lastName: null | string;
    address: null | string;
    phone: null | string;
    businesses: any;
    __v: any;
    lastLogin: string;
    profileImage: string | null;
  };
  message: any;
  code: any;
  errors: any;
}

export default function useUserData({
  refetch = false,
}: {
  refetch?: boolean;
}) {
  const isDataAvailable = useQuery({
    queryKey: ["userDetails"],
    enabled: false,
  }).data;

  const { data, isLoading, error }: UseQueryResult<IUserDetailsResult> =
    useQuery({
      queryKey: ["userDetails"],
      enabled: !refetch ? true : !isDataAvailable,
      queryFn: () => getUser(),
    });

  return { data, isLoading, error };
}
