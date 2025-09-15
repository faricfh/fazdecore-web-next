import { useMutation } from "@tanstack/react-query";
import EventAcaraService from "@features/admin/event-acara/api/eventAcara.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { EventAcaraError } from "@features/admin/event-acara/types";

export function useUpsertEventAcara<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  opts?: { defaultField?: Path<TFieldValues>; onSuccess?: () => void }
) {
  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await EventAcaraService.save(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      opts?.onSuccess?.();
    },
    onError: (error: AppError<EventAcaraError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
    },
  });
}

