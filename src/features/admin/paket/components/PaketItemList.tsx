"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Plus, Pencil, Trash2 } from "lucide-react";
import type { PaketItem } from "@features/admin/paket/types";
import CreatePaketItemDialog from "./CreatePaketItemDialog";
import EditPaketItemDialog from "./EditPaketItemDialog";
import DeletePaketItemDialog from "./DeletePaketItemDialog";

type Props = {
  paketId: number;
  items: PaketItem[];
};

export default function PaketItemList({ paketId, items }: Props) {
  const [openCreate, setOpenCreate] = useState(false);
  const [editItem, setEditItem] = useState<PaketItem | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Item / Keuntungan Paket</h3>
        <Button size="sm" onClick={() => setOpenCreate(true)}>
          <Plus className="size-4" />
          Tambah Item
        </Button>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground italic py-4 text-center border rounded-md">
          Belum ada item. Klik &quot;Tambah Item&quot; untuk menambahkan.
        </p>
      ) : (
        <ul className="divide-y border rounded-md">
          {items.map((item, idx) => (
            <li key={item.id ?? idx} className="flex items-center justify-between px-4 py-3 gap-2">
              <span className="text-sm">{item.nama}</span>
              <div className="flex items-center gap-1 shrink-0">
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setEditItem(item)}>
                  <Pencil className="size-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-destructive hover:text-destructive"
                  onClick={() => item.id != null && setDeleteId(item.id)}
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <CreatePaketItemDialog paketId={paketId} open={openCreate} onOpenChange={setOpenCreate} />

      {editItem && (
        <EditPaketItemDialog
          item={editItem}
          paketId={paketId}
          open={Boolean(editItem)}
          onOpenChange={(open) => { if (!open) setEditItem(null); }}
        />
      )}

      <DeletePaketItemDialog
        id={deleteId}
        open={deleteId !== null}
        onOpenChange={(open) => { if (!open) setDeleteId(null); }}
      />
    </div>
  );
}
