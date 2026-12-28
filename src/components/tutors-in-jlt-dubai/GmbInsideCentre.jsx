import CourseGallery from "@/components/shared/CourseGallery";
import { getCourseGalleryData } from "@/data/coursePageSectionsConfig";

// Same photos and layout as the homepage gallery, with this page's own heading and neutral alt text.
const ALT_TEXT = {
  "classroom-team": "Ignite tutors beside a classroom smart board",
  "jlt-reception": "Reception desk at Ignite Training Institute",
  "ignite-team-group": "Ignite Training Institute team",
};

const home = getCourseGalleryData("home");

const CONFIG = {
  ...home,
  id: "jlt-2-gallery",
  subHeading: "INSIDE THE CENTRE",
  titlePrefix: "A Look Inside Our",
  titleHighlight: "Tuition Centre in Jumeirah Lake Towers",
  description:
    "Our centre is on Level 11 of Tiffany Tower in Cluster W, JLT. Students attend one-to-one or small-group lessons here, and the same tutors also teach online for families who prefer to learn from home. Take a look around before you book your free demo class.",
  dialogLabel: "JLT centre photo gallery",
  images: home.images.map((image) => {
    const name = image.src.split("/").pop().replace(".webp", "");
    return ALT_TEXT[name] ? { ...image, alt: ALT_TEXT[name] } : image;
  }),
};

export default function GmbInsideCentre() {
  return <CourseGallery config={CONFIG} />;
}
