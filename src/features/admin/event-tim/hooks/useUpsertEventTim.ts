import { useMutation } from "@tanstack/react-query";
import EventTimService from "@features/admin/event-tim/api/eventTim.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { EventTimError } from "@features/admin/event-tim/types";

export function useUpsertEventTim<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  opts?: { defaultField?: Path<TFieldValues>; onSuccess?: () => void }
) {
  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await EventTimService.save(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      opts?.onSuccess?.();
    },
    onError: (error: AppError<EventTimError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
    },
  });
}

