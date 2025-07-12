"use client";

import ComponentCard from "@/components/common/ComponentCard";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Select from "@/components/form/Select";
import Button from "@/components/ui/button/Button";
import { ROUTES } from "@/constants/routes";
import { ChevronDownIcon } from "@/icons";
import { User } from "@/types/user";
import { FormEvent } from "react";
import useSaveUser from "../hooks/useSaveUser";
import useUserForm from "../hooks/useUserForm";

interface UserFormProps {
  user?: User;
}

export default function UserForm({ user }: UserFormProps) {
  const { errors, setErrors } = useUserForm();
  const { mutate: processSave, isPending } = useSaveUser(setErrors);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    formData.append("id_user_role", "1");

    if (user?.id != null && user?.id != undefined) {
      formData.append("id", user?.id.toString());
    }

    processSave(formData);
  };

  const options = [{ value: "1", label: "Admin" }];

  return (
    <form onSubmit={handleSubmit}>
      <ComponentCard title="Form User">
        <div>
          <Label>Nama</Label>
          <Input
            name="nama"
            type="text"
            placeholder="Masukan nama"
            defaultValue={user?.nama ?? ""}
            error={Boolean(errors.nama)}
          />
          {errors.nama && (
            <p className="text-theme-xs text-error-500 mt-1.5">{errors.nama}</p>
          )}
        </div>
        <div>
          <Label>Username</Label>
          <Input
            name="username"
            type="text"
            placeholder="Masukan username"
            defaultValue={user?.username ?? ""}
            autoComplete="username"
            error={Boolean(errors.username)}
          />
          {errors.username && (
            <p className="text-theme-xs text-error-500 mt-1.5">
              {errors.username}
            </p>
          )}
        </div>
        {!user?.id && (
          <div>
            <Label>Password</Label>
            <Input
              name="password"
              type="password"
              placeholder="Masukan password"
              defaultValue={user?.password ?? ""}
              autoComplete="current-password"
              error={Boolean(errors.password)}
            />
            {errors.password && (
              <p className="text-theme-xs text-error-500 mt-1.5">
                {errors.password}
              </p>
            )}
          </div>
        )}
        <div>
          <Label>Role</Label>
          <div className="relative">
            <Select
              options={options}
              onChange={() => {}}
              className="dark:bg-dark-900"
              error={Boolean(errors.id_user_role)}
              defaultValue={"1"}
            />
            <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
              <ChevronDownIcon />
            </span>
          </div>
          {errors.id_user_role && (
            <p className="text-theme-xs text-error-500 mt-1.5">
              {errors.id_user_role}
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
