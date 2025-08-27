import GaleriService from "@features/admin/galeri/api/galeri.service";
import GridGaleri from "../common/GridGaleri";

export default async function GaleriSection() {
  const { data: listGaleri } = await GaleriService.getListGaleri({
    perPage: 10
  });

  return (
    <section className="py-12">
      <div className="container mx-auto px-6 lg:px-12">
        <h2 className="text-3xl lg:text-4xl font-semibold mb-8 text-center">
          <span className="text-gold border-b-2 border-gold">Galeri</span>{" "}
          <span className="text-white">Koleksi</span>
        </h2>
        <GridGaleri listGaleri={listGaleri} />
      </div>
    </section>
  );
}
