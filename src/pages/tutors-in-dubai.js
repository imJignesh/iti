import Head from "next/head";
import dynamic from "next/dynamic";
import LazySection from "@/components/LazySection";
// 1. Import the reusable schema component
import SEO from "@/components/SEO";
import JsonLd from "@/components/JsonLd";
// Assuming shared components are kept in their original path
const MarqueeBanner = dynamic(() => import('@/components/shared/MarqueeBanner'));
import { getMarqueeData } from '@/data/marqueeConfig';
import ReviewsSection from '@/components/shared/ReviewsSection';
import { getReviewsData } from '@/data/reviewsData';
import InfoCardLeft from '@/components/shared/InfoCardLeft';
import InfoCardForm from '@/components/shared/InfoCardForm';
import { subjectPages, subjectFormConfigs } from '@/data/heroSubjects';
import OurApproach from '@/components/shared/OurApproach';
import { getOurApproachData } from '@/data/ourApproachConfig';
import UniversityCrad from '@/components/shared/UniversityCrad';
import { getUniversityCradData } from '@/data/universityCradConfig';
import YearPlanner from '@/components/shared/YearPlanner';
import SubjectSupport from '@/components/shared/SubjectSupport';
import { getSubjectSupportData } from '@/data/subjectSupportConfig';
const OurTrainers = dynamic(() => import('@/components/tutors/ourTrainers'));
import SubjectsCard1 from '@/components/tutors/SubjectCard1';
import CourseGallery from '@/components/shared/CourseGallery';
import WhatWeOfferSection from '@/components/shared/WhatWeOfferSection';
import { getWhatWeOfferData } from '@/data/whatWeOfferConfig';
import IgniteAchievements from '@/components/tutors/igniteAchivement';
import Blog from "@/components/tutors/Blog";
import OurPromise from '@/components/shared/OurPromise';
import { getOurPromiseData } from '@/data/ourPromiseConfig';
import StartSteps from '@/components/shared/StartSteps';
import CourseCentres from '@/components/shared/CourseCentres';
import {
  getCourseGalleryData,
  getStartStepsData,
  getYearPlannerData,
} from '@/data/coursePageSectionsConfig';
import Accordion from '@/components/shared/Accordion';
import { accordionSections } from '@/data/accordionSections';
import FAQSection from '@/components/shared/FaqSection';
import { faqSections } from '@/data/faqSections';

const tutorsReviews = getReviewsData("tutors");

// 1. ACCEPT the headerHeight prop
const Tutors = ({ headerHeight }) => {

  // ----------------------------------------------------
  // 👇 COMBINED JSON-LD SCHEMAS DEFINITION FOR THIS PAGE
  // ----------------------------------------------------
  const tutorsSchema = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqSections.tutorsDubai.faqData.map(({ question, answer }) => ({
        "@type": "Question",
        "name": question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": typeof answer === "string" ? answer : ""
        }
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://ignitetraininginstitute.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Tutors In Dubai",
          "item": "https://ignitetraininginstitute.com/tutors-in-dubai"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "@id": "https://ignitetraininginstitute.com/",
      "name": "Ignite Training Institute",
      "url": "https://ignitetraininginstitute.com/",
      "logo": "https://ignitetraininginstitute.com/images/logo.webp",
      "description": "Ignite Training Institute is a leading tutoring centre in Dubai, UAE offering expert IB, IGCSE, A-Level, AP, ACT, and Homeschooling support for students.",
      "foundingDate": "2015",
      "telephone": "+971588589958",
      "email": "connect@ignitetraininginstitute.com",
      "address": [
        {
          "@type": "PostalAddress",
          "streetAddress": "1503, Al Moosa Tower 1, Sheikh Zayed Road, Near Emirates Towers Metro (Sea Side)",
          "addressLocality": "Dubai",
          "addressCountry": "AE"
        },
        {
          "@type": "PostalAddress",
          "streetAddress": "Tiffany Tower, Level 11, Cluster W, Jumeirah Lake Towers",
          "addressLocality": "Dubai",
          "addressCountry": "AE"
        }
      ],
      "areaServed": [
        {
          "@type": "City",
          "name": "Dubai"
        },
        {
          "@type": "Country",
          "name": "United Arab Emirates"
        }
      ],
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+971588589958",
          "contactType": "customer service",
          "email": "connect@ignitetraininginstitute.com",
          "areaServed": "AE",
          "availableLanguage": ["English", "Arabic"]
        },
        {
          "@type": "ContactPoint",
          "telephone": "+971588589958",
          "contactType": "sales",
          "url": "https://wa.me/+971588589958",
          "contactOption": "TollFree",
          "availableLanguage": "English"
        }
      ],
      "sameAs": [
        "https://www.facebook.com/ignitetraininginstitute",
        "https://www.instagram.com/ignitetraininginstitute/",
        "https://www.linkedin.com/company/ignite-training-institute"
      ],
      "knowsAbout": [
        "IGCSE",
        "GCSE",
        "British curriculum",
        "A-Level",
        "IB Diploma Programme",
        "IB Middle Years Programme",
        "Advanced Placement",
        "ACT",
        "UCAT",
        "Homeschooling"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Course",
      "@id": "https://ignitetraininginstitute.com/tutors-in-dubai",
      "name": "Expert Tutoring in Dubai for IB, IGCSE, A-Levels, AP, and Standardised Tests",
      "description": "Ignite's tutors in Dubai deliver personalised academic support across IB (MYP and IBDP), IGCSE, A-Levels, AP, ACT, UCAT, and homeschooling. Programs are tailored to each student's pace and goals, with online and in-person options across Dubai.",
      "url": "https://ignitetraininginstitute.com/tutors-in-dubai",
      "image": "https://ignitetraininginstitute.com/assets/tutors.webp",
      "educationalLevel": "Secondary and Pre-University Education",
      "educationalCredentialAwarded": "Improved grades across IB, IGCSE, A-Levels, AP, ACT, and UCAT",
      "inLanguage": "en",
      "teaches": [
        "Mathematics",
        "Physics",
        "Chemistry",
        "Biology",
        "Computer Science",
        "Economics",
        "English",
        "French",
        "Spanish",
        "Accounting",
        "Business Studies",
        "Psychology"
      ],
      "provider": {
        "@type": "EducationalOrganization",
        "@id": "https://ignitetraininginstitute.com/",
        "name": "Ignite Training Institute",
        "url": "https://ignitetraininginstitute.com/"
      },
      "audience": {
        "@type": "EducationalAudience",
        "educationalRole": "student",
        "audienceType": "Secondary and pre-university students preparing for IB, IGCSE, A-Levels, AP, ACT, and UCAT"
      },
      "hasCourseInstance": [
        {
          "@type": "CourseInstance",
          "name": "One-On-One Personalised Tutoring",
          "description": "Bespoke one-on-one tutoring with flexible scheduling, personalised lesson plans, and ongoing progress tracking through tests and feedback. Available across all curriculums and standardised tests.",
          "courseMode": ["Blended", "Onsite", "Online"]
        },
        {
          "@type": "CourseInstance",
          "name": "Small Group Training (SGT) Programs",
          "description": "Small group tutoring (3 to 6 students) offering collaborative learning with individualised attention, regular unit tests, and mock exams under exam-like conditions.",
          "courseMode": ["Blended", "Onsite", "Online"]
        }
      ]
    }
  ];
  // ----------------------------------------------------
  // 👆 END OF SCHEMA DEFINITION
  // ----------------------------------------------------


  return (
    <>
      <SEO
                loadInnerStyles={true}
        title="Tutors In Dubai - IB, IGCSE, A-Levels, AP, & More"
        description="Gain academic efficiency with the tutors in Dubai - IB, IGCSE, A-Levels, AP, & more, Our expert tutors offer tailored support for curriculums"
        url="https://ignitetraininginstitute.com/tutors-in-dubai"
      />
      <Head>
<link
          rel="preload"
          href="/assets/motutors.webp"
          as="image"
          type="image/webp"
          media="(max-width: 768px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          href="/assets/tutors.webp"
          as="image"
          type="image/webp"
          media="(min-width: 769px)"
          fetchPriority="high"
        />
      </Head>
      {/* 2. RENDER THE SCHEMA COMPONENT, passing the combined array */}
      <JsonLd schema={tutorsSchema} />

      {/* 2. APPLY the style for paddingTop to the scroll container */}
      <div
        className='overflow-hidden innerpage page-content-padding'
      >
        <section data-scroll-section className="hero-section">
          <div className="hero-container">
            {/* LCP Image moved here for immediate painting (SSR) */}
            <picture className="hero-bg">
              <source media="(max-width: 768px)" srcSet="/assets/motutors.webp" />
              <img
                src="/assets/tutors.webp"
                alt="Tutors in Dubai"
                fetchPriority="high"
                width="1200"
                height="800"
                className="hero-img"
                style={{ opacity: 1, visibility: 'visible' }}
              />
            </picture>

            <div className="row g-0 h-100">
              <InfoCardLeft {...subjectPages.tutorsDubai} />
              <InfoCardForm formConfig={subjectFormConfigs.tutorsDubai} />
            </div>
          </div>

          <style jsx>{`
            .hero-container {
              position: relative;
              max-width: 90vw;
              margin-inline: auto;
              margin-block: 0;
              min-height: 750px;
              border-radius: 1.5rem;
              overflow: hidden;
              isolation: isolate;
            }
            .hero-bg {
              position: absolute;
              top: 0;
              left: 0;
              width: 100%;
              height: 100%;
              z-index: -1;
            }
            .hero-img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              object-position: center 35%; 
            }
            @media (max-width: 1100px) {
              .hero-container {
                max-width: 95vw;
              }
            }
          `}</style>
        </section>

        <LazySection>
          <section data-scroll-section>
            <MarqueeBanner config={getMarqueeData('standard')} />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <OurApproach config={getOurApproachData('tutorsDubai')} />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <UniversityCrad logos={getUniversityCradData().logos} />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <YearPlanner config={getYearPlannerData('tutorsDubai')} />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <SubjectSupport config={getSubjectSupportData('tutorsDubai')} />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <SubjectsCard1 />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <ReviewsSection
              testimonials={tutorsReviews}
              title="What Families Say After a Few Months With Ignite Training Institute"
            />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <OurTrainers />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <CourseGallery config={getCourseGalleryData('tutorsDubai')} />
          </section>
        </LazySection>

        <LazySection>
          <WhatWeOfferSection config={getWhatWeOfferData('tutorsDubai')} />
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <IgniteAchievements />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <OurPromise config={getOurPromiseData('tutors')} />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <StartSteps config={getStartStepsData('tutorsDubai')} />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <CourseCentres
              title="Two Easy Places to Learn, Or Join From Home"
              intro="Many families compare coaching institutes in Dubai before choosing, and we always suggest visiting first. Suppose you are looking for a tuition centre near you; both of our centres are easy to reach, one on Sheikh Zayed Road and one in JLT. We also teach online, so you can find a tutor in the UAE even if you live outside Dubai."
            />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <FAQSection {...faqSections.tutorsDubai} />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <Blog />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <Accordion {...accordionSections.tutorsDubai} />
          </section>
        </LazySection>
      </div>
    </>
  );
};

export default Tutors;