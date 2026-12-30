import SEO from "@/components/SEO";
import GmbHero from "@/components/tutors-in-jlt-dubai/GmbHero";
import GmbWhatWeTeach from "@/components/tutors-in-jlt-dubai/GmbWhatWeTeach";
import GmbHowItWorks from "@/components/tutors-in-jlt-dubai/GmbHowItWorks";
import GmbInsideCentre from "@/components/tutors-in-jlt-dubai/GmbInsideCentre";
import GmbFindUs from "@/components/tutors-in-jlt-dubai/GmbFindUs";
import GmbFormSection from "@/components/tutors-in-jlt-dubai/GmbFormSection";
import GmbAreas from "@/components/tutors-in-jlt-dubai/GmbAreas";
import GmbGuides from "@/components/tutors-in-jlt-dubai/GmbGuides";
import GmbTutors from "@/components/gmb/GmbTutors";
import LazySection from "@/components/LazySection";
import ReviewsSection from "@/components/shared/ReviewsSection";
import { getReviewsData } from "@/data/reviewsData";
import { getTrainersData } from "@/data/trainersData";
import FaqSection from "@/components/shared/FaqSection";
import JsonLd from "@/components/JsonLd";
import { getBranchOrganizationNodes } from "@/data/organizationSchema";

const gmbReviews = getReviewsData("homeCopy");
const gmbTrainers = getTrainersData("home");
const pageUrl = "https://ignitetraininginstitute.com/tutors-in-jlt-dubai";
const branchId = "https://ignitetraininginstitute.com/#localbusiness-jlt";

const gmbFaqs = [
  { question: "Where is your JLT tuition centre, and when is it open?", answer: "Our centre is in Tiffany Tower, Cluster W, on Level 11. The nearest metro station is DMCC Metro, and it is also easy to reach from Dubai Marina and JBR. We are open every day from 9:30 am to 9 pm. Use the map on this page for live directions." },
  { question: "Do your tutors teach at home in JLT, or only at the centre?", answer: "Lessons take place at our Tiffany Tower centre in JLT or live online with the same tutors. Many students use a mix of both." },
  { question: "Which curricula and exams do your tutors in JLT Dubai teach?", answer: "We teach IB (Diploma and MYP), IGCSE and GCSE, A-Levels, AP and the ACT. We also support homeschooled students and private candidates. Tutors teach to your child's exam board, such as Cambridge CAIE, Pearson Edexcel, AQA, IBO or College Board." },
  { question: "Which subjects can my child study at the JLT centre?", answer: "Maths, Physics, Chemistry, Biology, Computer Science, Economics, English, Business Studies, Accounting, Psychology, French and Spanish. If you are unsure which subject to start with, Maths is a good place to begin. See how our maths tutors in Dubai teach." },
  { question: "Which year groups do you teach?", answer: "Our lessons are for students from Grade 6 to Year 13, across IB, IGCSE and GCSE, A-Level and AP. We also support ACT preparation and homeschooled students." },
  { question: "How do I book a free demo class at the JLT centre?", answer: "Fill in the demo form on this page and choose your course, or call or message us on WhatsApp at +971 58 858 9958. Tell us your child's curriculum, subject and year, and we will confirm a time at the centre or online. You can book a free demo class at any time." },
  { question: "What happens in the free demo class?", answer: "The tutor runs a short level check to see which topics your child understands and where they lose marks. If your child feels nervous about a new tutor, the demo is a low-pressure way to meet one first. You then hear what to work on first and which lesson format would suit them. There is no commitment to continue." },
  { question: "Who will teach my child at the JLT centre?", answer: "Your child is matched with a tutor for their subject and exam board. Our tutors cover Maths, the sciences, Computer Science, Economics and Business, English and languages, and they have between 3 and 13+ years of teaching experience. You can see the full team on our Our Team page." },
  { question: "Do you offer private tutors in JLT Dubai for one-to-one lessons?", answer: "Yes. One-to-one lessons suit students with specific weak areas or tight targets. Small groups suit students who learn well alongside others. Both run in person at our JLT centre or online, and many students use a mix." },
  { question: "How much does tuition cost at your JLT centre?", answer: "Fees depend on the curriculum, subject, year and lesson format (one-to-one, small group or online). Message us on WhatsApp for a per-hour or package price, or ask at your free demo class. The demo itself is free." },
];

const gmbSchema = {
  "@context": "https://schema.org",
  "@graph": [
    ...getBranchOrganizationNodes("jlt"),
    {
      "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl,
      name: "Tutors in JLT Dubai for IB, IGCSE, A-Level, AP | Ignite",
      description: "Private tutoring at Tiffany Tower, Cluster W, JLT, for IB, IGCSE, A-Level, AP and ACT students. One-to-one and small-group lessons at the centre or online, starting with a free demo class.",
      isPartOf: { "@id": "https://ignitetraininginstitute.com/#website" },
      about: { "@id": branchId }, mainEntity: { "@id": branchId },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` }, inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`, itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://ignitetraininginstitute.com/" },
        { "@type": "ListItem", position: 2, name: "Tutors in JLT Dubai", item: pageUrl },
      ]
    },
    {
      "@type": "Service", "@id": `${pageUrl}#service`, name: "Tutoring in JLT Dubai",
      description: "One-to-one and small-group tutoring at Tiffany Tower, Level 11, Cluster W, Jumeirah Lake Towers, or online. Book a free demo class.",
      url: pageUrl, serviceType: "Tutoring", provider: { "@id": branchId },
      areaServed: [{ "@type": "City", name: "Dubai" }, { "@type": "Place", name: "Jumeirah Lake Towers" }],
    },
    {
      "@type": "FAQPage", "@id": `${pageUrl}#faq`, mainEntity: gmbFaqs.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      }))
    },
  ],
};

export default function GmbLandingPage() {
  return (
    <>
      <SEO
        title="Tutors in JLT Dubai for IB, IGCSE, A-Level, AP | Ignite"
        description="Tutors in JLT Dubai for IB, IGCSE, A-Level and AP, Grades 6 to 13. Visit our Tiffany Tower centre in Cluster W or learn online. Book a free demo class today."
        url={pageUrl}
      />
      <JsonLd schema={gmbSchema} />

      <main className="gmbLandingPage innerpage page-content-padding" aria-label="GMB landing page">
        <GmbHero />
        <GmbWhatWeTeach />
        <GmbAreas />
        <GmbHowItWorks />
        <LazySection>
          <div data-scroll-section>
            <GmbTutors trainers={gmbTrainers} />
          </div>
        </LazySection>
        <LazySection>
          <div className="gmbReviewsSection" data-scroll-section>
            <ReviewsSection
              testimonials={gmbReviews}
              title="WHAT FAMILIES SAY AFTER WORKING WITH IGNITE"
              ratingLabel="on Google · Ignite, Sheikh Zayed Road centre"
              note="Reviews from Ignite students and parents. Our JLT centre is new on Google, so these come from our Sheikh Zayed Road profile."
            />
          </div>
        </LazySection>
        <LazySection>
          <div className="gmbInsideCentreSection" data-scroll-section>
            <GmbInsideCentre />
          </div>
        </LazySection>
        <LazySection>
          <div className="gmbFindUsSection" data-scroll-section>
            <GmbFindUs />
          </div>
        </LazySection>
        <LazySection>
          <section className="gmbFaqSection" data-scroll-section>
            <FaqSection
              subHeading="FAQS"
              title={'Common Questions About <highlight>Tutors in JLT Dubai</highlight>'}
              description="Find out where our centre is, what we teach, who teaches it and how to book your first class."
              faqData={gmbFaqs}
            />
          </section>
        </LazySection>
        <GmbGuides />
        <LazySection>
          <GmbFormSection />
        </LazySection>
      </main>

      <style jsx>{`
        .gmbLandingPage {
          min-height: 60vh;
        }
      `}</style>

      <style jsx global>{`
        .gmbLandingPage .trainersSection .fade-in-section,
        .gmbLandingPage .gmbReviewsSection .fade-in-section,
        .gmbLandingPage .gmbInsideCentreSection .fade-in-section,
        .gmbLandingPage .gmbFindUsSection .fade-in-section,
        .gmbLandingPage .gmbFaqSection .fade-in-section {
          opacity: 1;
          visibility: visible;
          transform: none;
        }
        /* Tutor subjects were 0.7vw (about 10px on a laptop) at 50% opacity; keep them readable on this page only */
        .gmbLandingPage .trainersSection .trainerCard .trainerSubtitle {
          font-size: clamp(13px, 0.8vw, 15px);
          opacity: 0.85;
          color: #233467;
        }
      `}</style>
    </>
  );
}
