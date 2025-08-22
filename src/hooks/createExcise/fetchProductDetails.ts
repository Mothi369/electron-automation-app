import {  useQuery, UseQueryResult } from "@tanstack/react-query";

import { getCompanyList } from "@/services/ExciseModule/createExcise/manageProducts";


interface ProductDetails {
  formattedCompanyData: any; 
}
export default function fetchProductDetails(): ProductDetails {
  //get companies list
  const { data: companyData }: UseQueryResult<any> = useQuery({
    queryKey: ["companiesList"],
    queryFn: () => getCompanyList(),
  });
  const formattedCompanyData = companyData?.data?.map((item: any) => ({
    ...item,

    //erpSchema: formatErpSchemaProperties(erp.erpSchema),
  }));

  /*  function settleHook() {
   QueryClient.invalidateQueries({
     queryKey: ["orgDetails"],
     refetchType: "all",
   });
 } */
  return {
    formattedCompanyData,
  };
}