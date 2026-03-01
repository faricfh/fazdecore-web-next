import GaleriService from "@features/admin/galeri/api/galeri.service";
import GridGaleri from "./GridGaleri";

export default async function GaleriSection() {
  const { data: listGaleri } = await GaleriService.getListGaleri({
    perPage: 10,
  });

  return (
    <section className="container-section py-10 md:py-12">
      <div className="mb-7 text-center">
        <p className="section-kicker mb-2">Portofolio Terpilih</p>
        <h2 className="section-title text-3xl md:text-4xl">Galeri Karya FazDecore</h2>
      </div>
      <GridGaleri listGaleri={listGaleri} />
    </section>
  );
}
