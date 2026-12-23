/**
 * GALLERY — files live in /public/gallery.
 * To use a real photo: overwrite the .jpg with the same file name, then set `placeholder: false`
 * (removes the "Sample" tag) and, if the new photo has a different shape, update width/height.
 */
export type GalleryCategory = "Ceilings" | "Wall Paneling" | "TV Units" | "Jali" | "Mouldings";

export type GalleryItem = {
  id: string;
  file: string;
  title: string;
  category: GalleryCategory;
  width: number;
  height: number;
  alt: string;
  placeholder: boolean;
  /** show on Home "featured designs" */
  featured?: boolean;
};

export const galleryCategories: GalleryCategory[] = ["Ceilings", "Wall Paneling", "TV Units", "Jali", "Mouldings"];

export const gallery: GalleryItem[] = [
  { id: "ceiling-01", file: "ceiling-01.jpg", title: "Simple cove ceiling", category: "Ceilings", width: 1200, height: 1500, alt: "POP false ceiling with a single gold cove light line, Nagpur", placeholder: true, featured: true },
  { id: "ceiling-02", file: "ceiling-02.jpg", title: "Double cove ceiling", category: "Ceilings", width: 1200, height: 1200, alt: "Double cove POP ceiling with two glowing light layers", placeholder: true, featured: true },
  { id: "wall-01", file: "wall-01.jpg", title: "Fluted wall panel", category: "Wall Paneling", width: 1200, height: 1500, alt: "Fluted wall panel with vertical grooves in warm light", placeholder: true, featured: true },
  { id: "tv-01", file: "tv-01.jpg", title: "TV unit wall", category: "TV Units", width: 1200, height: 1200, alt: "POP TV unit wall with framed panel and concealed light", placeholder: true, featured: true },
  { id: "jali-01", file: "jali-01.jpg", title: "POP jali screen", category: "Jali", width: 1200, height: 1500, alt: "POP jali design with diamond lattice pattern", placeholder: true, featured: true },
  { id: "ceiling-03", file: "ceiling-03.jpg", title: "Box / coffered ceiling", category: "Ceilings", width: 1200, height: 1500, alt: "Box coffered POP ceiling with gold-lit panels", placeholder: true },
  { id: "ceiling-04", file: "ceiling-04.jpg", title: "Round ceiling", category: "Ceilings", width: 1200, height: 1200, alt: "Round POP ceiling design with circular cove light", placeholder: true },
  { id: "wall-02", file: "wall-02.jpg", title: "Bed back paneling", category: "Wall Paneling", width: 1200, height: 1200, alt: "Gypsum bed back wall paneling with framed mouldings", placeholder: true },
  { id: "tv-02", file: "tv-02.jpg", title: "TV unit with side niches", category: "TV Units", width: 1200, height: 1500, alt: "TV unit with tall side niches and edge lighting", placeholder: true },
  { id: "jali-02", file: "jali-02.jpg", title: "Circular jali pattern", category: "Jali", width: 1200, height: 1200, alt: "POP jali design with circular repeating pattern", placeholder: true },
  { id: "moulding-01", file: "moulding-01.jpg", title: "Cornice moulding", category: "Mouldings", width: 1200, height: 1500, alt: "Decorative POP cornice moulding along the ceiling edge", placeholder: true },
  { id: "moulding-02", file: "moulding-02.jpg", title: "Ceiling rose moulding", category: "Mouldings", width: 1200, height: 1200, alt: "Layered POP moulding frame design", placeholder: true },
];
