import { getColSpan } from "../utils/galeri-layout";

export default function GaleriItemSkeleton({ index }: { index: number }) {
  return (
    <div
      className={`fd-galeri-item col-span-${getColSpan(index)} fd-skeleton`}
    />
  )
}