import { useQueries } from "@tanstack/react-query";
import { fetchCompanyNames,  fetchProductTypes, fetchProductNames/* , fetchExciseFormPreview */ } from "../services/ExciseModule/createExcise/createExciseServices";
import { fetchExciseForms } from "@/services/ExciseModule/createExcise/createExcise";

export function useCompanyNames(orgId: string, companyName?: string, productType?: string/* , exciseFormType?: string */) {
    const queries = [
        {
          queryKey: ["companyNames", orgId],
          queryFn: () => fetchCompanyNames({ queryKey: ["companyNames", orgId] }), 
          staleTime: 5 * 60 * 1000,
        },
        {
          queryKey: ["exciseForms"],
          queryFn: fetchExciseForms,
        },
        
      ];
    
    if (companyName) {
        queries.push({
          queryKey: ["productTypes", companyName],
          queryFn: () => fetchProductTypes({ queryKey: ["productTypes",orgId, companyName] }), 
        });
    }
    
    if (companyName && productType) {
        queries.push({
          queryKey: ["productNames", companyName, productType],
          queryFn: () => fetchProductNames({ queryKey: ["productNames", orgId,companyName, productType] }), 
        });
    }

   /*  if (exciseFormType) {
        queries.push({
          queryKey: ["exciseFormPreview", exciseFormType],
          queryFn: () => fetchExciseFormPreview({ queryKey: ["exciseFormPreview", exciseFormType] }),
        });
      } */
    
  const queryResults = useQueries({ queries });

    
    return {
        companyNames: queryResults[0]?.data,
        exciseForms: queryResults[1]?.data,
        productTypes: queryResults[2]?.data,
        productNames: queryResults[3]?.data,
        exciseFormPreview: queryResults[4]?.data,
        isLoading: queryResults.some((query) => query.isLoading),
        isError: queryResults.some((query) => query.isError),
        error: queryResults.find((query) => query.error)?.error,
    };
}
