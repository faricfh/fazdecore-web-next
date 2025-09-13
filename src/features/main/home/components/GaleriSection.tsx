import GridGaleri from "@/components/common/GridGaleri";
import GaleriService from "@features/admin/galeri/api/galeri.service";

export default async function GaleriSection() {
  const { data: listGaleri } = await GaleriService.getListGaleri({
    perPage: 10
  });

  return (
    <section className="py-12">
      <div className="container-section">
        <h2 className="text-3xl lg:text-4xl font-semibold mb-8 text-center">
          <span className="heading-gradient">Galeri</span>{" "}
          <span className="text-white">Koleksi</span>
        </h2>
        <GridGaleri listGaleri={listGaleri} />
      </div>
    </section>
  );
}
