import {
  UseQueryResult,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import {  useSearchParams } from 'react-router-dom';

import { useAlert } from '@/components/shared/AlertBar/AlertBar';
import { IPaginationData } from '@/components/shared/Table/Table';
import {
  getFiledExcises,
} from '@/services/ExciseModule/ExciseServices';
import { formatTimestamp } from '@/utils/methods';

export default function useFiledExcise({ refetch = true }: { refetch?: boolean }) {
  const [data, setData] = useState<any>([]);
  const [searchParam] = useSearchParams();
  const alert = useAlert();
  const page = searchParam.get('page');
  const queryClient = useQueryClient();
  

  /* const settle = () => {
    let refetch = null;
    if (refetch) {
      clearTimeout(refetch);
    }
    refetch = setTimeout(() => {
      queryClient.invalidateQueries({
        queryKey: ['excises', page],
        refetchType: 'all',
      });
    }, 3000);
  }; */

  const isDataAvailable = !!queryClient.getQueryData(['excises', page]);

  const { data: excise, isLoading: fetching }: UseQueryResult<any> = useQuery({
    queryKey: ['excises', page],
    enabled: refetch || !isDataAvailable,
    queryFn: () => getFiledExcises(page || '1'),
  });

  const pagination = excise?.page as IPaginationData | undefined;

  useEffect(() => {
    setData(excise?.data);
  }, [excise]);



  const rowData = useMemo(() => {
    return (
      Array.isArray(data) &&
      data?.map((item: any) => ({
        ...item,
        id: item?._id,
        // createdOn: formatTimestamp(item?.createdOn),
      }))
    );
  }, [data]);

  return {
    filedExciseList: rowData,
    fetching,
    alert,
    pagination,
  };
}
