import { useMutation } from "@tanstack/react-query";

import {
  saveTemplateDetails,
  updateTemplateDetails,
  uploadExciseTemplate,
} from "@/services/ExciseModule/createExcise/createExcise";
import { useAlert } from "@/components/shared/AlertBar/AlertBar";

export interface updatedPayload {
  queryString: string;
  formData: FormData;
}
export default function useCreateExciseFlow({
  onSettled,
  onError,
}: {
  onSettled?: (data: any) => void;
  onError?: (data: any) => void;
}) {
  const alert = useAlert();
  //upload template
  const { mutateAsync: uploadTemplate } = useMutation({
    mutationFn: (updatedPayload) => {
      return uploadExciseTemplate(updatedPayload);
    },
  });

  //save as draft
  const { status: saveDraftStatus, mutateAsync: saveTemplateDraft } =
    useMutation({
      mutationFn: (params: any) =>
        saveTemplateDetails({
          data: params.payload,
        }),
      onSuccess(data, _variables, _context) {
        onSettled?.(data);
        /*  settleHook(); */
      },
      onError(error) {
        onError?.(error);
      },
    });

  //update draft
  const { status: updateDraftStatus, mutateAsync: updateTemplateDraft } =
    useMutation({
      mutationFn: (params: any) =>
        updateTemplateDetails(params.exciseData, params.exciseId),
      onSuccess(data, _variables, _context) {
        onSettled?.(data);
      },
      onError(error) {
        onError?.(error);
      },
    });

  return {
    uploadTemplate,
    saveDraftStatus,
    saveTemplateDraft,
    updateTemplateDraft,
    updateDraftStatus,
    alert,
  };
}
