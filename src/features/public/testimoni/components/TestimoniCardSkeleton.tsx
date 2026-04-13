import { Skeleton } from "@/components/public-ui/Skeleton";

interface Props {
  variant?: "testi" | "tp",
}

export default function TestimoniCardSkeleton({ variant = "testi" }: Props) {

  const isTesti = variant === "testi";
  const base = isTesti ? "fd-skel-testi" : "fd-skel-tp";
  const light = variant === "tp";

  return (
    <div className={base}>
      <Skeleton light={light} className={`${base}__stars`} />
      <Skeleton light={light} className={`${base}__line1`} />
      <Skeleton light={light} className={`${base}__line2`} />
      <Skeleton light={light} className={`${base}__line3`} />
      <Skeleton light={light} className={`${base}__name`} />
      <Skeleton light={light} className={`${base}__role`} />
    </div>
  );
}
