/**
 * BLOG — starter articles, written as DRAFTS for you to approve.
 * To publish one: read it, correct anything that is not how you really work, then set
 *   published: true  and  date: "YYYY-MM-DD"
 * Drafts are NOT built into the live site (no page, no sitemap entry). To read them, run `npm run dev`
 * and open /blog. They show a DRAFT banner there.
 * `{rate:id}` is replaced with the live price from data/rates.ts.
 */
export type Section = { heading: string; paras?: string[]; list?: string[] };
export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  published: boolean;
  /** ISO date, e.g. "2027-01-10". Required when published. */
  date: string;
  sections: Section[];
  /** service page slugs to link at the end */
  related: string[];
};

export const posts: Post[] = [
  {
    slug: "pop-false-ceiling-cost-nagpur",
    title: "POP false ceiling cost in Nagpur: what decides the price",
    metaTitle: "POP False Ceiling Cost in Nagpur: What Decides It | Ali Interior",
    metaDescription: "What goes into the price of a POP or gypsum false ceiling in Nagpur: area, design, light cuts and material. Starting rates from the Ali Interior rate card.",
    excerpt: "Two ceilings of the same size can cost very different amounts. Here is what actually moves the price, and how to compare quotes fairly.",
    published: false,
    date: "",
    sections: [
      { heading: "A ceiling is priced by what is built, not only by its size", paras: [
        "People often ask for one rate per sq ft for a false ceiling. A single number is easy to quote, but it hides a lot. A flat gypsum ceiling and a layered ceiling with a cove, profile lights and a POP border are both “false ceilings”, yet the second one takes far more frame, cutting and finishing. The area is the starting point. The design decides the rest.",
      ] },
      { heading: "What changes the price", list: [
        "Area: the measured area of the ceiling, as agreed with you.",
        "Design: steps, drops, curves and borders take more frame and more finishing than a plain flat ceiling.",
        "Lighting: cove lights, profile lights and recessed spots each need cutting or grooves built in at the frame stage.",
        "Material: the brand and type of gypsum board and channel affects the price.",
        "Site: height of the room, access, and whether the old ceiling or wall needs work first.",
        "Finish: how much finishing and what finish you want at handover.",
      ] },
      { heading: "Starting rates from our rate card", paras: [
        "Our rate card, dated December 2026, lists gypsum channel ceiling work by brand. For example, USG Knauf 1kg channel gypsum ceiling is listed from {rate:usg-knauf-ceiling}, and Saint Gobain Gyproc 1kg channel from {rate:saint-gobain-ceiling}. Cutting items are listed separately, such as profile light cutting at {rate:profile-light-cutting} and ceiling groove at {rate:ceiling-groove}.",
        "These are starting rates for the card items. Rates are subject to change, and the final price is confirmed after a site visit. The full card is on our rate card page, with an estimator for a rough number.",
      ] },
      { heading: "How steps and drops are counted", paras: [
        "In a layered ceiling, the vertical face of each step is also work. Our rate card conditions state how each kind of vertical is counted when the area is worked out, for example round ceiling single vertical is counted 2 times. Ask any contractor, including us, to show how the area in your quotation was worked out.",
      ] },
      { heading: "How to compare two quotations fairly", list: [
        "Check that both quotations include material, or both exclude it.",
        "Ask which brand of board and channel is used.",
        "Ask how steps and verticals are counted in the area.",
        "Ask whether light cuts, grooves and finishing are included.",
        "Ask what happens on rework, and when the advance is due.",
      ] },
      { heading: "Getting an exact price", paras: [
        "The honest answer to “what will my ceiling cost” comes after a site visit, when the room is measured and the design is agreed. Send a photo of a ceiling you like and the room size on WhatsApp to start.",
      ] },
    ],
    related: ["pop-false-ceiling-nagpur", "pvc-panel-ceiling-nagpur"],
  },
  {
    slug: "pvc-panel-vs-gypsum-ceiling",
    title: "PVC panel vs gypsum ceiling: which should you choose?",
    metaTitle: "PVC Panel vs Gypsum Ceiling: Which to Choose | Ali Interior",
    metaDescription: "A plain comparison of PVC panel and gypsum false ceilings for Nagpur homes: moisture, design freedom, finish, speed and upkeep, with room-by-room suggestions.",
    excerpt: "Neither is better everywhere. Here is how PVC and gypsum compare, and where each makes sense in a home.",
    published: false,
    date: "",
    sections: [
      { heading: "The short answer", paras: [
        "PVC panels are quick to fit and easy to wipe clean, so they suit rooms where moisture or maintenance matters. Gypsum ceilings give more freedom in shape, steps and lighting, so they suit rooms where the ceiling is part of the design. Many homes use both.",
      ] },
      { heading: "Moisture", paras: [
        "PVC does not soak up water the way a paper-faced board can, which is why it is common in kitchens, passages and balconies. Standard gypsum board is meant for dry interiors, and a persistent leak or damp can damage it. In either case, if a ceiling is damp, the leak needs to be found and fixed first.",
      ] },
      { heading: "Design freedom", paras: [
        "Gypsum and POP can be shaped into steps, drops, curves and large coves, with detail added in POP. PVC comes in panels, so it suits flat ceilings and straight lines. Fluted PVC adds vertical lines, but it is not the material for a deep layered design.",
      ] },
      { heading: "Lighting", paras: [
        "Both can take recessed lights. A cove or profile light with a hidden glow is easier to build into a gypsum ceiling, because the groove or gap is made at the frame stage.",
      ] },
      { heading: "Finish and upkeep", list: [
        "PVC: the surface is the finished surface. It can be wiped clean, and it does not need paint.",
        "Gypsum: the joints are filled and finished, and the surface is painted. You can repaint it in any colour later.",
        "Repairs: a PVC panel can usually be replaced as a strip. A gypsum ceiling is patched and painted.",
      ] },
      { heading: "Speed", paras: [
        "A PVC ceiling is usually quicker to finish because there is no board jointing or wet finishing. A gypsum ceiling takes longer, and a designed one takes longer still.",
      ] },
      { heading: "Room-by-room suggestions", list: [
        "Living room: gypsum or POP, for steps and cove lighting.",
        "Bedroom: gypsum or POP, with a soft cove light.",
        "Kitchen and passage: PVC is a practical choice.",
        "Balcony or utility area: PVC.",
        "Shop or office: gypsum, PVC, or an Armstrong grid ceiling if you need access above.",
      ] },
      { heading: "Rates", paras: [
        "Our rate card lists a PVC panel ceiling from {rate:pvc-panel-ceiling} and a fluted PVC panel ceiling from {rate:fluted-pvc-panel-ceiling}, and gypsum ceiling work from {rate:usg-knauf-ceiling}. These are starting rates, and the final price is confirmed after a site visit.",
      ] },
    ],
    related: ["pvc-panel-ceiling-nagpur", "pop-false-ceiling-nagpur", "armstrong-ceiling-nagpur"],
  },
  {
    slug: "fluted-panel-ideas-tv-wall",
    title: "Fluted panel ideas for a TV wall",
    metaTitle: "Fluted Panel Ideas for a TV Wall in Your Home | Ali Interior",
    metaDescription: "Practical fluted panel ideas for a TV wall: full-height flutes, fluted side panels, lighting, niches and wiring, with notes on gypsum versus PVC flutes.",
    excerpt: "A fluted TV wall can look calm or busy. These ideas, and a few practical checks, help you land on the calm one.",
    published: false,
    date: "",
    sections: [
      { heading: "Why fluted panels work behind a TV", paras: [
        "The TV is a dark rectangle in the middle of the wall. Vertical flutes around it add texture and draw the eye upward, so the wall feels taller and the TV feels set into the room instead of stuck on it.",
      ] },
      { heading: "Ideas to consider", list: [
        "Full wall of flutes with the TV centred. Simple, calm and easy to live with.",
        "Flutes on both sides with a plain or stone-look panel behind the TV. Keeps the TV area clean.",
        "A fluted band above or around the TV, with a plain wall elsewhere.",
        "Flutes with a profile light at the top, so each groove catches the light in the evening.",
        "Flutes with a floating low unit below, for storage without a heavy cabinet.",
        "A niche on one side for décor, kept to one niche so the wall does not get busy.",
      ] },
      { heading: "Gypsum flutes or PVC flutes", paras: [
        "Gypsum flutes are built into the wall and can be painted in any colour. PVC flutes are ready-made panels, quick to fix and easy to wipe clean. Our rate card lists fluted PVC from {rate:fluted-pvc-panel-ceiling}, a starting rate that is confirmed after a site visit.",
      ] },
      { heading: "Practical checks before you decide", list: [
        "Decide the TV size and mounting height first, then design around it.",
        "Plan where the cables, set-top box and power sockets go, and keep them reachable.",
        "Leave ventilation for equipment kept in a niche.",
        "Plan the light before the wall is built, because grooves are made at the frame stage.",
        "Keep the number of materials small. Two or three finishes on one wall is usually enough.",
      ] },
      { heading: "Keep it in proportion", paras: [
        "In a small room, narrower flutes and a lighter colour keep the wall from feeling heavy. In a large room, a bolder design with wider sections holds its own. Bring photos of walls you like, and we can tell you how they would work in your room at the site visit.",
      ] },
    ],
    related: ["tv-unit-wall-panel-nagpur", "fluted-wall-panel-nagpur", "gypsum-wall-paneling-nagpur"],
  },
  {
    slug: "how-to-plan-cove-lighting",
    title: "How to plan cove lighting for a false ceiling",
    metaTitle: "How to Plan Cove Lighting for a False Ceiling | Ali Interior",
    metaDescription: "A practical guide to planning cove lighting in a false ceiling: decide early, hide the strip, choose a warm colour, plan power access and avoid glare and hot spots.",
    excerpt: "Cove lighting looks effortless when it is planned early. Here is a checklist to use before the ceiling frame is built.",
    published: false,
    date: "",
    sections: [
      { heading: "What cove lighting is", paras: [
        "Cove lighting is light that is hidden in a ledge or gap in the ceiling and bounces off the ceiling or wall, so you see a soft glow and not the light source. It is usually made with an LED strip inside a step or groove of a false ceiling.",
      ] },
      { heading: "Decide before the frame is built", paras: [
        "The step, groove or gap for a cove is built at the frame stage. Adding a cove after the ceiling is closed usually means cutting into a finished ceiling. Tell your contractor about cove lighting at the site visit, not after the work has started.",
      ] },
      { heading: "A planning checklist", list: [
        "Room height: a cove takes some height. Check what is left after the design.",
        "Position: along the edge of the room, around a step, or around a central drop.",
        "Hide the strip: set the strip back so that it is not visible from where you sit.",
        "Even glow: a continuous strip gives an even glow, and gaps show up as dark patches.",
        "Colour: warm white is a common choice for living rooms and bedrooms, and a cooler colour can suit a work area.",
        "Dimming: if you want to dim the light, say so early, since the driver must support it.",
        "Power access: the LED driver needs a place that you can reach later for service.",
        "Fan and spots: place them so that the glow, fans and recessed lights do not fight each other.",
      ] },
      { heading: "Cove or profile light", paras: [
        "A profile light is a strip set in a slim channel, often used along a wall or around a panel. It is cut into the ceiling or wall at the frame stage. Our rate card lists profile light cutting from {rate:profile-light-cutting} and ceiling groove from {rate:ceiling-groove}, as starting rates confirmed after a site visit.",
      ] },
      { heading: "Common mistakes", list: [
        "Deciding on cove lighting after the ceiling is finished.",
        "A visible strip with hot spots along the edge.",
        "Mixing different light colours in one room by accident.",
        "No access to the driver.",
        "Too many light layers, so the ceiling feels busy.",
      ] },
      { heading: "Next step", paras: [
        "Send a photo of a ceiling you like and the room size on WhatsApp. At the site visit we check the height, the light points and the options, and give a written quotation with material.",
      ] },
    ],
    related: ["pop-false-ceiling-nagpur", "bed-back-paneling-nagpur", "pop-jali-design-nagpur"],
  },
];

const isProd = process.env.NODE_ENV === "production";
export const publishedPosts = posts.filter((p) => p.published && p.date);
/** Published posts always; drafts only in development, so you can read them locally. */
export const visiblePosts = isProd ? publishedPosts : posts;
export const postBySlug = (slug: string) => visiblePosts.find((p) => p.slug === slug);
