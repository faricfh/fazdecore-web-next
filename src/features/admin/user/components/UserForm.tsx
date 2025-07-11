"use client";

import ComponentCard from "@/components/common/ComponentCard";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Select from "@/components/form/Select";
import Button from "@/components/ui/button/Button";
import { ROUTES } from "@/constants/routes";
import { ChevronDownIcon } from "@/icons";
import { User } from "@/types/user";
import { FormEvent, useState } from "react";

interface UserFormProps {
  user?: User;
}

export default function UserForm({ user }: UserFormProps) {
  const [errors] = useState<Partial<Record<keyof User, string>>>({});
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };
  const isPending = false;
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
            error={Boolean(errors.username)}
          />
          {errors.username && (
            <p className="text-theme-xs text-error-500 mt-1.5">
              {errors.username}
            </p>
          )}
        </div>
        <div>
          <Label>Role</Label>
          <div className="relative">
            <Select
              options={options}
              placeholder="Pilih Role"
              onChange={() => {}}
              className="dark:bg-dark-900"
              error={Boolean(errors.id_user_role)}
              defaultValue={user?.id_user_role?.toString()}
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
