/* Image set for Run 1 (main page and Solutions page), docs/healthcare-landing-plan.md section 6. Fresh photographs from Unsplash (free license,
   no attribution required), downloaded at 2800px wide and saved as WebP in /public/healthcare/hn. Each image is used in one place on the new
   pages and sits in a slot of a matching shape, so none is cropped more than about 10%. Clinics and Hospitals images come in their own runs. */

const P = (n: string) => `/healthcare/hn/${n}.webp`;

export type HnImage = { src: string; alt: string; pos: string; use: string; by: string };

export const HERO_MOSAIC: HnImage[] = [
  { src: P("hero-portrait-a"), alt: "A care team member in teal scrubs with folded arms", pos: "50% 22%", use: "Main hero, tall tile top left (portrait)", by: "Ocho Artex Media" },
  { src: P("hero-man"), alt: "A doctor in a white coat with a stethoscope and folded arms", pos: "50% 30%", use: "Main hero, tall tile right (portrait)", by: "Usman Yousaf" },
  { src: P("hero-tree"), alt: "A white clinic room with a tree in the center", pos: "50% 50%", use: "Main hero, wide tile bottom left (room)", by: "rawkkim" },
];

/* The five Solutions tabs, in tab order (landscape rooms behind the app card). */
export const SOLUTION_BACKDROPS: HnImage[] = [
  { src: P("sol-relationships"), alt: "A clean clinic reception with a wooden wall and a long white desk", pos: "50% 50%", use: "Patient Relationships tab", by: "Dr. Kanapon Phumratprapin" },
  { src: P("sol-operations"), alt: "A bright hospital lobby with a curved reception desk", pos: "50% 50%", use: "Practice Operations tab", by: "Martha Dominguez de Gouveia" },
  { src: P("sol-engagement"), alt: "Sunlight on chairs in an empty waiting room", pos: "50% 50%", use: "Patient Engagement tab", by: "Jun Ren" },
  { src: P("sol-access"), alt: "A clinic waiting room with a teal sofa and a plant", pos: "50% 50%", use: "Patient Access & Payments tab", by: "Benyamin Bohlouli" },
  { src: P("sol-insights"), alt: "A clinician reviewing a scan on a tablet at a desk", pos: "50% 50%", use: "Growth and Insights tab", by: "Vitaly Gariev" },
];

/* The Solutions page: the gradient card portrait and the five section images. */
export const SOLUTIONS_PAGE: HnImage[] = [
  { src: P("portrait-card"), alt: "A care team member in blue scrubs resting a hand on their chin", pos: "50% 20%", use: "Solutions page, gradient card portrait", by: "Praise Judah" },
  { src: P("page-relationships"), alt: "A doctor in a white lab coat pointing at something", pos: "50% 30%", use: "Solutions page, Patient Relationships section", by: "Bermix Studio" },
  { src: P("page-operations"), alt: "A care team member in navy scrubs smiling", pos: "50% 25%", use: "Solutions page, Practice Operations section", by: "Beatriz Mendez" },
  { src: P("page-engagement"), alt: "Hands holding a tablet over a desk with a stethoscope", pos: "50% 40%", use: "Solutions page, Patient Engagement section", by: "Nappy" },
  { src: P("page-treatment"), alt: "A calm treatment room with a desk and a couch", pos: "50% 50%", use: "Solutions page, Patient Access & Payments section", by: "Marios Gkortsilas" },
  { src: P("page-insights"), alt: "A bright modern clinic interior", pos: "50% 50%", use: "Solutions page, Growth and Insights section", by: "Deliberate Directions" },
];
