import Trainers from "@/components/shared/Trainers";

const trainersData = [
  {
    name: "SHWETHA", alt: "Shwetha, Biology and Chemistry tutor at Ignite Training Institute",
    img: "/images/team/shwetha.webp",
    subtitle: "Biology & Chemistry",
    experience: "6+ YEARS",
    color: "green",
  },
  {
    name: "ASHWANI", alt: "Ashwani, Maths tutor at Ignite Training Institute",
    img: "/images/team/ashwani.webp",
    subtitle: "Maths",
    experience: "7+ YEARS",
    color: "blue",
  },
  {
    name: "HARSHA", alt: "Harsha, Economics and Business tutor at Ignite Training Institute",
    img: "/images/team/harsha.webp",
    subtitle: "Economics & Business",
    experience: "10+ YEARS",
    color: "green",
  },
];

// Names are stored in capitals; the alt text uses normal capitals and says what the tutor teaches.
const withAlt = (list) => list.map((t) => ({
  ...t,
  alt: t.alt || `${t.name.replace(/\b([A-Z])([A-Z]*)/g, (m, f, r) => f + r.toLowerCase())}, ${t.subtitle} tutor at Ignite Training Institute`,
}));

export default function GmbTutors({ location = "JLT Dubai", trainers }) {
  return (
    <Trainers
      trainers={withAlt(trainers || trainersData)}
      subHeading="OUR TUTORS"
      title={<>Meet the Private Tutors in <span className="trainersHighlight">{location}</span> Behind Our Lessons</>}
    />
  );
}
