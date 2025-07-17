"use client";

import Button from "@/components/ui/button/Button";
import useUserSetPasswordForm from "../hooks/useUserSetPasswordForm";
import { ROUTES } from "@/constants/routes";
import ComponentCard from "@/components/common/ComponentCard";
import Label from "@/components/form/Label";
import Input from "@/components/form/input/InputField";
import { FormEvent } from "react";
import { User } from "@/types/user";
import useSetPasswordUser from "../hooks/useSetPasswordUser";

interface UserSetPasswordForm {
  user: User;
}

export default function UserSetPasswordForm({ user }: UserSetPasswordForm) {
  const { errors, setErrors } = useUserSetPasswordForm();
  const { mutate: processSave, isPending } = useSetPasswordUser(setErrors);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    formData.append("id", user.id!.toString());

    processSave(formData);
  };
  return (
    <form onSubmit={handleSubmit}>
      <ComponentCard title="Form Set Password">
        <div>
          <Label>Password</Label>
          <Input
            name="password"
            type="password"
            placeholder="Masukan password"
            autoComplete="current-password"
            error={Boolean(errors.password)}
          />
          {errors.password && (
            <p className="text-theme-xs text-error-500 mt-1.5">
              {errors.password}
            </p>
          )}
        </div>
        <div>
          <Label>Password (Konfirmasi)</Label>
          <Input
            name="password_confirmation"
            type="password"
            placeholder="Masukan password (konfirmasi)"
            autoComplete="current-password"
            error={Boolean(errors.password_confirmation)}
          />
          {errors.password_confirmation && (
            <p className="text-theme-xs text-error-500 mt-1.5">
              {errors.password_confirmation}
            </p>
          )}
        </div>
        <div className="flex items-center gap-3 mt-1">
          <Button
            type="submit"
            size="sm"
            variant="primary"
            disabled={isPending}
          >
            {isPending ? "Menyimpan..." : "Simpan"}
          </Button>
          <Button
            href={ROUTES.ADMIN.USER}
            type="submit"
            size="sm"
            variant="outline"
            disabled={isPending}
          >
            Kembali
          </Button>
        </div>
      </ComponentCard>
    </form>
  );
}
