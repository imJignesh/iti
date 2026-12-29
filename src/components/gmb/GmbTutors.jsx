import Trainers from "@/components/shared/Trainers";

const trainersData = [
  {
    name: "SHWETHA",
    img: "/images/team/shwetha.webp",
    subtitle: "Biology & Chemistry",
    experience: "6+ YEARS",
    color: "green",
  },
  {
    name: "ASHWANI",
    img: "/images/team/ashwani.webp",
    subtitle: "Maths",
    experience: "7+ YEARS",
    color: "blue",
  },
  {
    name: "HARSHA",
    img: "/images/team/harsha.webp",
    subtitle: "Economics & Business",
    experience: "10+ YEARS",
    color: "green",
  },
];

export default function GmbTutors({ location = "JLT Dubai" }) {
  return (
    <Trainers
      trainers={trainersData}
      subHeading="OUR TUTORS"
      title={<>Meet the Private Tutors in <span className="trainersHighlight">{location}</span> Behind Our Lessons</>}
    />
  );
}
