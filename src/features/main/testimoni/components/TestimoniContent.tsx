import TestimoniService from "@/features/admin/testimoni/api/testimoni.service";
import TestimoniCard from "./TestimoniCard";

export default async function TestimoniContent() {
  const { data: listTestimoni } = await TestimoniService.getListTestimoni({
    is_published: 1,
    is_featured: 1,
    sort: "-created_at",
    perPage: 3,
  });

  return (
    <div className="fd-testi-grid">
      {listTestimoni.map(item => (
        <TestimoniCard key={item.id} item={item} />
      ))}
    </div>
  )
}