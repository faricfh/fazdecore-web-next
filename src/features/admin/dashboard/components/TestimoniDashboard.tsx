import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Testimoni } from "@features/admin/testimoni/types";
import { ROUTES } from "@/constants/routes";
import { Star } from "lucide-react";

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3 w-3 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
        />
      ))}
    </div>
  );
}

interface Props {
  testimoni: Testimoni[];
}

export default function TestimoniDashboard({ testimoni }: Props) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              Testimoni Terbaru
            </CardTitle>
            <CardDescription>5 testimoni terakhir dari pelanggan</CardDescription>
          </div>
          <Link href={ROUTES.ADMIN.TESTIMONI} className="text-sm text-primary hover:underline">
            Lihat semua
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        {testimoni.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">Belum ada testimoni.</p>
        ) : (
          <div className="space-y-3">
            {testimoni.map((t) => (
              <div key={t.id} className="border-b last:border-0 pb-3 last:pb-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{t.nama_klien ?? "-"}</p>
                  {t.rating != null && <RatingStars rating={t.rating} />}
                </div>
                {t.pesan && (
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{t.pesan}</p>
                )}
                <div className="flex items-center gap-2 mt-1">
                  {t.acara && (
                    <span className="text-xs text-muted-foreground">{t.acara}</span>
                  )}
                  {t.is_published ? (
                    <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full">
                      Published
                    </span>
                  ) : (
                    <span className="text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full">
                      Draft
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
