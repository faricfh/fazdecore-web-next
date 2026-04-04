import GaleriService from "@/features/admin/galeri/api/galeri.service";
import GaleriGridClient from "./GaleriGridClient";


export default async function GaleriGrid() {

  const { data: listGaleri } = await GaleriService.getListGaleri({
    perPage: 6,
  });

  return <GaleriGridClient listGaleri={listGaleri} />;
}