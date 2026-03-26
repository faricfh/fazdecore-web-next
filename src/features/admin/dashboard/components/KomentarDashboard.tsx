import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Komentar } from "@/types/komentar";
import { ROUTES } from "@/constants/routes";
import { MessageCircle } from "lucide-react";

const STATUS_LABEL: Record<string, string> = {
  pending: "Pending",
  approved: "Disetujui",
  rejected: "Ditolak",
};

const STATUS_CLASS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

interface Props {
  komentar: Komentar[];
}

export default function KomentarDashboard({ komentar }: Props) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              Komentar Terbaru
            </CardTitle>
            <CardDescription>5 komentar terakhir yang masuk</CardDescription>
          </div>
          <Link href={ROUTES.ADMIN.KOMENTAR} className="text-sm text-primary hover:underline">
            Lihat semua
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        {komentar.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">Belum ada komentar.</p>
        ) : (
          <div className="divide-y">
            {komentar.map((k) => (
              <div key={k.id} className="flex items-start justify-between py-3 gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">{k.nama ?? "-"}</p>
                    {k.email && (
                      <p className="text-xs text-muted-foreground truncate">{k.email}</p>
                    )}
                  </div>
                  {k.isi && (
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{k.isi}</p>
                  )}
                </div>
                <span
                  className={`text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${
                    STATUS_CLASS[k.status ?? ""] ?? "bg-gray-100 text-gray-700"
                  }`}
                >
                  {STATUS_LABEL[k.status ?? ""] ?? k.status ?? "-"}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
