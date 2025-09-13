"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { MoreHorizontal, Pencil, Trash, KeyRound } from "lucide-react";
import type { User } from "@/types/user";
import EditUserDialog from "./EditUserDialog";
import SetPasswordUserDialog from "./SetPasswordUserDialog";
import DeleteUserDialog from "./DeleteUserDialog";

type Props = { user: User };

export default function UserRowActions({ user }: Props) {
  const [openEdit, setOpenEdit] = useState(false);
  const [openPassword, setOpenPassword] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="size-4" />
            <span className="sr-only">Buka menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem onSelect={() => setOpenEdit(true)}>
            <Pencil className="size-4" />
            Ubah
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setOpenPassword(true)}>
            <KeyRound className="size-4" />
            Atur Password
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={() => setOpenDelete(true)}>
            <Trash className="size-4" />
            Hapus
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditUserDialog user={user} open={openEdit} onOpenChange={setOpenEdit} />
      <SetPasswordUserDialog user={user} open={openPassword} onOpenChange={setOpenPassword} />
      <DeleteUserDialog id={user.id} open={openDelete} onOpenChange={setOpenDelete} />
    </>
  );
}
