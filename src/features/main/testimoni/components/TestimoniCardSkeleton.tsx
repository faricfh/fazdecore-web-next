import { Skeleton } from "@/components/public-ui/Skeleton";

export default function TestimoniCardSkeleton() {
  return (
    <div className="fd-skel-testi">
      <Skeleton className="fd-skel-testi__stars" />
      <Skeleton className="fd-skel-testi__line1" />
      <Skeleton className="fd-skel-testi__line2" />
      <Skeleton className="fd-skel-testi__line3" />
      <Skeleton className="fd-skel-testi__name" />
      <Skeleton className="fd-skel-testi__role" />
    </div>
  );
}
