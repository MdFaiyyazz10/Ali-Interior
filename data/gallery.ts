/**
 * GALLERY — files live in /public/gallery.
 * To use a real photo: overwrite the .jpg with the same file name, then set `placeholder: false`
 * (removes the "Sample" tag) and, if the new photo has a different shape, update width/height.
 */
export type GalleryCategory = "Ceilings" | "Wall Paneling" | "TV Units" | "Bed Back" | "Jali" | "Beading Frame" | "Mouldings";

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
  /** set false for photos used only on Services / Process (not shown in the Designs gallery) */
  showInGallery?: boolean;
};

export const galleryCategories: GalleryCategory[] = ["Ceilings", "Wall Paneling", "Bed Back", "TV Units", "Jali", "Beading Frame", "Mouldings"];

export const gallery: GalleryItem[] = [
  { id: "ceiling-01", file: "ceiling-01.jpg", title: "Curved cove ceiling", category: "Ceilings", width: 736, height: 1104, alt: "Curved POP false ceiling with warm cove lighting and a chandelier in a living room, Nagpur", placeholder: true, featured: true },
  { id: "ceiling-02", file: "ceiling-02.jpg", title: "Double cove ceiling", category: "Ceilings", width: 1212, height: 1297, alt: "Stepped double cove POP ceiling with warm light above a living room with marble TV wall", placeholder: true, featured: true },
  { id: "wall-01", file: "wall-01.jpg", title: "Fluted wall panel with cove light", category: "Wall Paneling", width: 480, height: 600, alt: "Wood-finish fluted wall panel lit by a warm cove light along the ceiling edge", placeholder: true, featured: true },
  { id: "tv-01", file: "tv-01.jpg", title: "TV unit wall", category: "TV Units", width: 1280, height: 960, alt: "TV unit wall with marble panel, fluted wood paneling and warm edge lighting under a cove ceiling", placeholder: true, featured: true },
  { id: "jali-01", file: "jali-01.jpg", title: "Backlit pattern panels", category: "Jali", width: 640, height: 960, alt: "Backlit gypsum ceiling panels with a diamond line pattern and glowing rounded edges", placeholder: true, featured: true },
  { id: "ceiling-03", file: "ceiling-03.jpg", title: "Layered cove with box panels", category: "Ceilings", width: 736, height: 981, alt: "Layered gypsum false ceiling with cove light and four rounded backlit box panels around a pendant light in a bedroom", placeholder: true },
  { id: "ceiling-04", file: "ceiling-04.jpg", title: "Rounded cove with strip lights", category: "Ceilings", width: 736, height: 1104, alt: "Rounded-corner gypsum ceiling with warm cove light and linear strip lights above a bedroom", placeholder: true },
  { id: "ceiling-05", file: "ceiling-05.jpg", title: "Layered ceiling with green accent", category: "Ceilings", width: 735, height: 919, alt: "Gypsum false ceiling with a green painted inner layer, curved cove light and fan above a bedroom with fluted wall panel", placeholder: true, featured: true },
  { id: "ceiling-06", file: "ceiling-06.jpg", title: "Layered ceiling with blue cove light", category: "Ceilings", width: 640, height: 960, alt: "Multi-layer gypsum ceiling with blue cove lighting, dark recessed boxes, spotlights and a chandelier", placeholder: true },
  { id: "punning-01", file: "punning-01.jpg", title: "Wall punning", category: "Wall Paneling", width: 736, height: 736, alt: "Worker applying smooth punning coat on a wall with a steel trowel", placeholder: true, showInGallery: false },
  { id: "plastering-01", file: "plastering-01.jpg", title: "Wall plastering at site", category: "Wall Paneling", width: 675, height: 1200, alt: "Plasterer finishing a wall on a scaffold plank at a building site", placeholder: true, showInGallery: false },
  { id: "shera-01", file: "shera-01.jpg", title: "Shera sheet ceiling, wood-grain white", category: "Ceilings", width: 736, height: 981, alt: "Wood-grain Shera cement sheet ceiling in white, fitted in long planks with light wiring points", placeholder: true },
  { id: "shera-02", file: "shera-02.jpg", title: "Shera sheet ceiling, walnut finish", category: "Ceilings", width: 736, height: 1309, alt: "Wood-grain Shera cement sheet ceiling planks in a dark walnut finish", placeholder: true },
  { id: "armstrong-01", file: "armstrong-01.jpg", title: "Armstrong ceiling GI grid", category: "Ceilings", width: 736, height: 981, alt: "GI grid framework of an Armstrong ceiling hung below a roof, before tiles are fitted", placeholder: true },
  { id: "armstrong-02", file: "armstrong-02.jpg", title: "Armstrong tile ceiling", category: "Ceilings", width: 735, height: 1304, alt: "Finished Armstrong grid ceiling with white mineral tiles along a long corridor", placeholder: true },
  { id: "cornice-01", file: "cornice-01.jpg", title: "Cornice profiles and ceiling roses", category: "Mouldings", width: 675, height: 1200, alt: "Range of plaster cornice profiles in different sizes with decorative ceiling roses and corner pieces", placeholder: true },
  { id: "cornice-02", file: "cornice-02.jpg", title: "Crown cornice moulding", category: "Mouldings", width: 736, height: 736, alt: "Close view of a layered white crown cornice moulding at the corner where wall meets ceiling", placeholder: true },
  { id: "wall-02", file: "wall-02.jpg", title: "Bed back paneling with wavy fluted wall", category: "Bed Back", width: 736, height: 1104, alt: "Bed back wall with wavy fluted panel edge lit by warm LED strip above a upholstered headboard", placeholder: true, featured: true },
  { id: "bed-01", file: "bed-01.jpg", title: "Bed back with glowing moon panel", category: "Bed Back", width: 736, height: 1097, alt: "Bedroom bed back wall with a large backlit moon panel on a fluted wood wall and cove ceiling", placeholder: true },
  { id: "bed-02", file: "bed-02.jpg", title: "Moon and cloud bed back design", category: "Bed Back", width: 736, height: 1104, alt: "Bed back wall with a backlit moon circle, cloud-shaped edge lighting and hanging star lights", placeholder: true },
  { id: "bed-03", file: "bed-03.jpg", title: "Arched fluted bed back panels", category: "Bed Back", width: 735, height: 1082, alt: "Bed back wall with three arched fluted wood panels with edge light and a crystal chandelier", placeholder: true, featured: true },
  { id: "wall-03", file: "wall-03.jpg", title: "Wood slat wall paneling", category: "Wall Paneling", width: 736, height: 736, alt: "Full-height wood-finish slat wall paneling with fine vertical grooves", placeholder: true },
  { id: "wall-04", file: "wall-04.jpg", title: "Grey fluted wall with floating bench", category: "Wall Paneling", width: 736, height: 981, alt: "Grey fluted wall paneling wrapping a corner above a floating marble bench", placeholder: true },
  { id: "tv-02", file: "tv-02.jpg", title: "Modular TV unit with slatted wall", category: "TV Units", width: 736, height: 1104, alt: "Modular floating TV unit with a black marble panel, backlit edge and slatted wall paneling", placeholder: true },
  { id: "tv-03", file: "tv-03.jpg", title: "Modular TV unit with marble panel", category: "TV Units", width: 736, height: 1104, alt: "Modular floating TV unit with a marble feature panel, slatted wood side panels and concealed edge lighting", placeholder: true, featured: true },
  { id: "jali-02", file: "jali-02.jpg", title: "3D geometric POP ceiling", category: "Jali", width: 736, height: 981, alt: "3D geometric pyramid pattern POP ceiling inside a stepped ceiling border with ceiling fans", placeholder: true },
  { id: "jali-03", file: "jali-03.jpg", title: "3D diamond pattern POP ceiling", category: "Jali", width: 706, height: 937, alt: "Full ceiling covered with 3D diamond pattern POP panels in white with recessed spotlights", placeholder: true },
  { id: "jali-04", file: "jali-04.jpg", title: "Backlit 3D panel ceiling", category: "Jali", width: 735, height: 986, alt: "Recessed ceiling section with 3D cushion-pattern panels lit by a warm LED cove strip", placeholder: true },
  { id: "moulding-01", file: "moulding-01.jpg", title: "Beading frame wall moulding", category: "Beading Frame", width: 736, height: 736, alt: "White beading frame moulding panels fitted on a grey wall, with a large central frame for a TV", placeholder: true, featured: true },
  { id: "moulding-02", file: "moulding-02.jpg", title: "Classic frame moulding wall", category: "Beading Frame", width: 736, height: 736, alt: "Classic raised frame moulding panels in white across a full wall, with a spotlight on the central panel", placeholder: true },
];

/**
 * Which gallery photo represents a service (Home bento + Services page).
 * Services not listed here keep their drawn artwork. Change the ids to swap photos.
 */
export const servicePhotos: Record<string, string> = {
  "pop-false-ceiling": "ceiling-01",
  "fluted-wall-design": "wall-01",
  "tv-unit": "tv-03",
  "pop-jali-design": "jali-01",
  "moulding-cornice": "cornice-02",
  "wall-punning": "punning-01",
  "shera-sheet-work": "shera-02",
  "armstrong-ceiling": "armstrong-02",
  "bed-back-paneling": "wall-02",
  "gypsum-wall-paneling": "wall-03",
  "pvc-paneling": "wall-04",
};

/** Photo shown beside a Process step (0-based step number -> gallery id). */
export const processPhotos: Record<number, string> = {
  3: "plastering-01", // Execution
  4: "punning-01", // Finishing & handover
};
