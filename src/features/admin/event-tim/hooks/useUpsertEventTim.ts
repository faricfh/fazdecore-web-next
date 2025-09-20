import { useMutation } from "@tanstack/react-query";
import EventTimService from "@/features/admin/event-tim/api/eventTim.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { EventTimError } from "@/features/admin/event-tim/types";
import { useFlashStore } from "@/stores/useFlashStore";

export function useUpsertEventTim<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  opts?: {
    defaultField?: Path<TFieldValues>;
    onSuccess?: () => void;
    successMessage?: string;
    errorMessage?: string;
  }
) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await EventTimService.save(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      setFlash("success", "Berhasil", opts?.successMessage ?? "Data tim berhasil disimpan");
      opts?.onSuccess?.();
    },
    onError: (error: AppError<EventTimError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
      setFlash("error", "Gagal", opts?.errorMessage ?? "Terjadi kesalahan saat menyimpan data tim");
    },
  });
}