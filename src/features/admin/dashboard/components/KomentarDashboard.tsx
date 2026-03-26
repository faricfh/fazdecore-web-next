import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { DashboardKomentar } from "@features/admin/dashboard/types";
import { ROUTES } from "@/constants/routes";
import { MessageCircle, Star } from "lucide-react";

interface Props {
  komentar: DashboardKomentar[];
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
                    {k.nama_produk && (
                      <p className="text-xs text-muted-foreground truncate">{k.nama_produk}</p>
                    )}
                  </div>
                  {k.uraian && (
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{k.uraian}</p>
                  )}
                </div>
                {k.rating != null && (
                  <div className="flex items-center gap-0.5 shrink-0">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-medium">{k.rating}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
