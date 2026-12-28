import Head from 'next/head';
import dynamic from "next/dynamic";
import LazySection from '@/components/LazySection';
// 1. Import the reusable schema component
import JsonLd from "@/components/JsonLd";
import SEO from "@/components/SEO";
import Accordion from '@/components/shared/Accordion';
import { accordionSections } from '@/data/accordionSections';
import Blog from "@/components/ap/Blog";
import SubjectSupport from '@/components/ap/SubjectSupport';
import FAQSection from '@/components/shared/FaqSection';
import { faqSections } from '@/data/faqSections';
import InfoCardLeft from '@/components/shared/InfoCardLeft';
import InfoCardForm from '@/components/shared/InfoCardForm';
import { subjectPages, subjectFormConfigs } from '@/data/heroSubjects';
import OurApproach from "@/components/ap/OurApproach";
import YearPlanner from '@/components/shared/YearPlanner';
import SubjectCard from '@/components/shared/SubjectCard';
import { getSubjectCardData } from '@/data/subjectCardConfig';
const BoardsAndStructure = dynamic(() => import('@/components/ap/BoardsAndStructure'));
const Trainers = dynamic(() => import("@/components/ap/Trainers"));
import CourseGallery from '@/components/shared/CourseGallery';
import WhatWeOfferSection from '@/components/ap/WhatWeOfferSection';
import IgniteAchievementsSideBySide from '@/components/shared/IgniteAchievementsSideBySide';
import { getSideBySideConfig } from '@/data/achievementsSideBySideConfigs';
const MarqueeBanner = dynamic(() => import('@/components/shared/MarqueeBanner'));
import { getMarqueeData } from '@/data/marqueeConfig';
import ReviewsSection from '@/components/shared/ReviewsSection';
import { getReviewsData } from '@/data/reviewsData';
import OurPromise from '@/components/shared/OurPromise';
import { getOurPromiseData } from '@/data/ourPromiseConfig';
import StartSteps from '@/components/shared/StartSteps';
import CourseCentres from '@/components/shared/CourseCentres';
import {
  getCourseGalleryData,
  getStartStepsData,
  getYearPlannerData,
} from '@/data/coursePageSectionsConfig';

const apReviews = getReviewsData("ap");

// 1. ACCEPT the headerHeight prop
const ap = ({ headerHeight }) => {

  // ----------------------------------------------------
  // 👇 COMBINED JSON-LD SCHEMAS DEFINITION FOR THIS PAGE
  // ----------------------------------------------------
  const apSchema = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqSections.ap.faqData.map(({ question, answer }) => ({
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
          "name": "Advanced Placements Tutors In Dubai",
          "item": "https://ignitetraininginstitute.com/advanced-placements-tutors-in-dubai"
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
      "@id": "https://ignitetraininginstitute.com/advanced-placements-tutors-in-dubai",
      "name": "Advanced Placement (AP) Tutoring in Dubai",
      "description": "Expert AP tutoring in Dubai for Grade 11 and Grade 12 students preparing for College Board Advanced Placement exams. Programs cover Calculus, Physics, Chemistry, Biology, English, Economics, and more, with diagnostic testing, mock exams, and personalised feedback to support college credit success.",
      "url": "https://ignitetraininginstitute.com/advanced-placements-tutors-in-dubai",
      "image": "https://ignitetraininginstitute.com/assets/ap_bg_main.webp",
      "educationalLevel": "Pre-University (Grade 11 and Grade 12)",
      "educationalCredentialAwarded": "Advanced Placement (AP) Exam Scores and College Credit",
      "inLanguage": "en",
      "teaches": [
        "AP Environmental Science",
        "AP Macroeconomics",
        "AP Microeconomics",
        "AP Psychology",
        "AP English Language and Composition",
        "AP French Language and Culture",
        "AP Spanish Language and Culture",
        "AP Calculus AB",
        "AP Calculus BC",
        "AP Statistics",
        "AP Computer Science A",
        "AP Computer Science Principles",
        "AP Physics 1 and 2: Algebra-Based",
        "AP Physics C: Electricity and Magnetism",
        "AP Physics C: Mechanics",
        "AP Chemistry",
        "AP Biology"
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
        "audienceType": "Grade 11 and Grade 12 students preparing for AP exams"
      },
      "hasCourseInstance": [
        {
          "@type": "CourseInstance",
          "name": "AP Full Syllabus Preparation In Groups",
          "description": "A 9-month program from August to May with 70+ hours of in-depth training per chosen subject. Weekly structured classes aligned with the academic calendar, in-house resources, mock exam series, and personalised feedback. Ideal for students pursuing AP courses in school.",
          "courseMode": ["Blended", "Onsite", "Online"]
        },
        {
          "@type": "CourseInstance",
          "name": "One-On-One Tutoring For Advanced Placements",
          "description": "Year-round AP-focused course built around each student's academic goals. Starts with a diagnostic test to assess strengths and gaps, followed by a fully customised learning plan with flexible scheduling, unit tests, and mock exams.",
          "courseMode": ["Blended", "Onsite", "Online"]
        }
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "bestRating": "5",
        "worstRating": "1",
        "ratingCount": "81",
        "reviewCount": "8"
      },
      "review": [
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Nidhi Choudhury"
          },
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5",
            "worstRating": "1"
          },
          "reviewBody": "We had a great experience with the instructor at Ignite. My child progressed amazingly under their guidance and achieved a good grade in Chemistry. Thank you so much to the Ignite team for supporting us in this!",
          "publisher": {
            "@type": "Organization",
            "name": "Google"
          }
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Nicole Morgan"
          },
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5",
            "worstRating": "1"
          },
          "reviewBody": "Sumit from Ignite went out of his way to arrange a tutor for my daughter on very short notice. The tutor was kind and competent and managed to quickly solve my daughter's doubt. Thank you! Highly recommend!",
          "publisher": {
            "@type": "Organization",
            "name": "Google"
          }
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Sara Kerr"
          },
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5",
            "worstRating": "1"
          },
          "reviewBody": "Really good tutoring sessions conducted. I'm a student going there myself and I really enjoy my Economics sessions with my tutor who gives good resources and explains/condenses concepts really well. Lots of past paper practice and very good at essay planning as well. Overall, I really enjoy the sessions I've been receiving here.",
          "publisher": {
            "@type": "Organization",
            "name": "Google"
          }
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Sushma Menon"
          },
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5",
            "worstRating": "1"
          },
          "reviewBody": "I was referred to Ignite by a family member who had previously used their services and was highly satisfied. From the start, the coordinator demonstrated exceptional professionalism in interactions with both parents and students. My daughter was initially struggling with economics, but under the guidance of the tutor, the subject became much more approachable and understandable. Their teaching style made a significant difference in my daughter’s confidence and performance. I would highly recommend this institute to anyone seeking additional academic support. Their dedication and quality of tutoring truly stand out, and I’m confident others will have a similarly positive experience. I would like to wish the team the very best of luck and I hope they will offer their services to many more countries within the Middle East in the future.",
          "publisher": {
            "@type": "Organization",
            "name": "Google"
          }
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Rosie Seldon"
          },
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5",
            "worstRating": "1"
          },
          "reviewBody": "The trainers were flexible and were able to help in difficult subjects like Physics. My son scored a 100/100 on one of his maths papers after working with the tutors. Great work.",
          "publisher": {
            "@type": "Organization",
            "name": "Google"
          }
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Abdullah Al Noubani"
          },
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5",
            "worstRating": "1"
          },
          "reviewBody": "Ignite provides high quality tutoring with knowledgeable tutors and provide beneficial resources.",
          "publisher": {
            "@type": "Organization",
            "name": "Google"
          }
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Shweta Monga"
          },
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5",
            "worstRating": "1"
          },
          "reviewBody": "They were happy to help regardless of my location. They also promptly responded to my request and set up a meeting on a short notice. It speaks a lot about their work ethics and I found them to be a credible institute.",
          "publisher": {
            "@type": "Organization",
            "name": "Google"
          }
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Alizah"
          },
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5",
            "worstRating": "1"
          },
          "reviewBody": "Been here for 3 years it was an amazing journey to be on academically and socially. Amazing vibe with the teachers.",
          "publisher": {
            "@type": "Organization",
            "name": "Google"
          }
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
        title="AP Tutors In Dubai | Best AP Prep Classes In UAE"
        description="Experience result-driven AP tutoring with programs tailored to match each student’s learning needs. Get practice tests, tailored strategies, & resources"
        url="https://ignitetraininginstitute.com/advanced-placements-tutors-in-dubai"
      />
      <Head>
<link
          rel="preload"
          href="/assets/homeschooling-bg.webp"
          as="image"
          type="image/webp"
          media="(max-width: 768px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          href="/assets/ap_bg_main.webp"
          as="image"
          type="image/webp"
          media="(min-width: 769px)"
          fetchPriority="high"
        />
      </Head>
      {/* 2. RENDER THE SCHEMA COMPONENT, passing the combined array */}
      <JsonLd schema={apSchema} />

      {/* 3. APPLY the style for paddingTop to the scroll container */}
      <div
        className='overflow-hidden innerpage page-content-padding'
      >
        <section data-scroll-section className="hero-section">
          <div className="hero-container">
            {/* LCP Image moved here for immediate painting (SSR) */}
            <picture className="hero-bg">
              <source media="(max-width: 768px)" srcSet="/assets/homeschooling-bg.webp" />
              <img
                src="/assets/ap_bg_main.webp"
                alt="Advanced Placements Background"
                fetchPriority="high"
                width="1200"
                height="800"
                className="hero-img"
                style={{ opacity: 1, visibility: 'visible' }}
              />
            </picture>

            <div className="row g-0 h-100">
              <InfoCardLeft
                title={subjectPages.ap?.title || "AP Tutors In Dubai, UAE<br /> For Confident Exam Prep"}
                subtitle={subjectPages.ap?.subtitle || "NEW AP BATCHES STARTS FROM 22ND AUGUST, 2025"}
                description={subjectPages.ap?.description || "Experience result-driven AP tutoring with programs tailored to each student's needs. Our AP courses build subject mastery & academic excellence in an interactive environment that prepares students for college."}
                infoRow={subjectPages.ap?.infoRow || []}
                buttons={subjectPages.ap?.buttons || []}
              />
              <InfoCardForm formConfig={subjectFormConfigs.ap} />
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
              object-position: center;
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
            <OurApproach />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <YearPlanner config={getYearPlannerData('ap')} />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <SubjectSupport />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <SubjectCard config={getSubjectCardData('ap')} />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <BoardsAndStructure />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <ReviewsSection
              testimonials={apReviews}
              title="AP Tutoring in Dubai That Students Actually Recommend"
            />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <Trainers />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <CourseGallery config={getCourseGalleryData('ap')} />
          </section>
        </LazySection>

        {/* what we offer Start */}
        <LazySection>
          <WhatWeOfferSection />
        </LazySection>
        {/* What We Offer End */}

        <LazySection>
          <section data-scroll-section>
            <IgniteAchievementsSideBySide config={getSideBySideConfig('ap')} />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <MarqueeBanner config={getMarqueeData('ap')} />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <OurPromise config={getOurPromiseData('ap')} />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <StartSteps config={getStartStepsData('ap')} />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <CourseCentres
              title="Our AP Centres in Dubai"
              intro="Visit our DIFC or JLT centre in Dubai, or join live online AP classes from anywhere in the UAE."
            />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <FAQSection {...faqSections.ap} />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <Blog />
          </section>
        </LazySection>
        <LazySection>
          <section data-scroll-section>
            <Accordion {...accordionSections.ap} />
          </section>
        </LazySection>
      </div>
    </>
  );
};

export default ap;