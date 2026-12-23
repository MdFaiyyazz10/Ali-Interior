import Image from "next/image";
import { gallery, servicePhotos } from "@/data/gallery";
import { ServiceVisual } from "./ServiceVisual";

/** Real photo for a service when one is mapped in data/gallery.ts, otherwise the drawn artwork. */
export function ServiceMedia({ id, className = "", sizes }: { id: string; className?: string; sizes: string }) {
  const photo = gallery.find((g) => g.id === servicePhotos[id]);
  if (!photo) return <ServiceVisual id={id} className={className} />;
  return <Image src={`/gallery/${photo.file}`} alt={photo.alt} fill sizes={sizes} className={`object-cover ${className}`} />;
}
