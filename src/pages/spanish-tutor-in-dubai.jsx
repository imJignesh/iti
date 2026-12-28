import LazySection from "@/components/LazySection";
import dynamic from "next/dynamic";
import Head from "next/head";
// 1. Import the reusable schema component
import JsonLd from "@/components/JsonLd";
import SEO from "@/components/SEO";
// Assuming shared components are kept in their original path
const MarqueeBanner = dynamic(() => import('@/components/shared/MarqueeBanner'));
import { getMarqueeData } from '@/data/marqueeConfig';
import ReviewsSection from '@/components/shared/ReviewsSection';
import { getReviewsData } from '@/data/reviewsData';

import Accordion from '@/components/shared/Accordion';
import { accordionSections } from '@/data/accordionSections';
import InfoCardLeft from '@/components/shared/InfoCardLeft';
import InfoCardForm from '@/components/shared/InfoCardForm';
import { subjectPages, subjectFormConfigs } from '@/data/heroSubjects';
import OurApproach from '@/components/shared/OurApproach';
import { getOurApproachData } from '@/data/ourApproachConfig';
import YearPlanner from '@/components/shared/YearPlanner';
import SubjectSupport from '@/components/shared/SubjectSupport';
import { getSubjectSupportData } from '@/data/subjectSupportConfig';
import SubjectCard from '@/components/shared/SubjectCard';
import { getSubjectCardData } from '@/data/subjectCardConfig';
const SpeakingAndListening = dynamic(() => import('@/components/spanish-tutoring/SpeakingAndListening'));
const Trainers = dynamic(() => import("@/components/spanish-tutoring/Trainers"));
import CourseGallery from '@/components/shared/CourseGallery';
import WhatWeOfferSection from '@/components/shared/WhatWeOfferSection';
import { getWhatWeOfferData } from '@/data/whatWeOfferConfig';
import IgniteAchievementsSideBySide from '@/components/shared/IgniteAchievementsSideBySide';
import { getSideBySideConfig } from '@/data/achievementsSideBySideConfigs';
import OurPromise from '@/components/shared/OurPromise';
import { getOurPromiseData } from '@/data/ourPromiseConfig';
import StartSteps from '@/components/shared/StartSteps';
import CourseCentres from '@/components/shared/CourseCentres';
import {
    getCourseGalleryData,
    getStartStepsData,
    getYearPlannerData,
} from '@/data/coursePageSectionsConfig';
import Blog from '@/components/tutors/Blog';
import SpanishTutorsFAQSection from '@/components/shared/FaqSection';
import { faqSections } from '@/data/faqSections';

const spanishReviews = getReviewsData("englishTutoring");
//comment
// Renamed main component: SubjectTutoring -> SpanishTutorsInDubai
const SpanishTutorsInDubai = ({ headerHeight }) => {

    // ----------------------------------------------------
    // 👇 COMBINED JSON-LD SCHEMAS DEFINITION FOR THIS PAGE
    // ----------------------------------------------------
    const spanishTutorsSchema = [
        {
            "@context": "https://schema.org",
            "@type": "Course",
            "@id": "https://ignitetraininginstitute.com/spanish-tutor-in-dubai",
            "name": "Spanish Tutoring in Dubai",
            "description": "Curriculum-aligned Spanish tutoring at Ignite Training Institute in Dubai, covering IB (MYP and IBDP, SL and HL), IGCSE/GCSE, A-Levels, and AP Spanish. Sessions build reading, writing, listening, and speaking skills with grammar, vocabulary, and exam preparation. Delivered online and in-person across Dubai.",
            "url": "https://ignitetraininginstitute.com/spanish-tutor-in-dubai",
            "image": "https://ignitetraininginstitute.com/assets/subject-tutoring.webp",
            "educationalLevel": "IB (MYP / IBDP), IGCSE / GCSE, A-Level, and AP",
            "educationalCredentialAwarded": "IB (MYP / IBDP) Spanish, IGCSE / GCSE Spanish, A-Level Spanish, and AP Spanish",
            "inLanguage": "en",
            "teaches": [
                "IB MYP Spanish",
                "IB Diploma Programme Spanish (SL / HL)",
                "IGCSE / GCSE Spanish",
                "A-Level Spanish",
                "AP Spanish"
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
                "audienceType": "IB, IGCSE, A-Level, and AP students"
            },
            "hasCourseInstance": [
                {
                    "@type": "CourseInstance",
                    "name": "IB Spanish Tutors (MYP)",
                    "courseMode": ["Onsite", "Online"]
                },
                {
                    "@type": "CourseInstance",
                    "name": "IB Spanish Tutors (IBDP)",
                    "courseMode": ["Onsite", "Online"]
                },
                {
                    "@type": "CourseInstance",
                    "name": "IGCSE/GCSE Spanish Tutors",
                    "courseMode": ["Onsite", "Online"]
                },
                {
                    "@type": "CourseInstance",
                    "name": "A-Levels Spanish Tutors",
                    "courseMode": ["Onsite", "Online"]
                },
                {
                    "@type": "CourseInstance",
                    "name": "AP Spanish Tutors",
                    "courseMode": ["Onsite", "Online"]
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
                { "@type": "City", "name": "Dubai" },
                { "@type": "Country", "name": "United Arab Emirates" }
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
            "@type": "FAQPage",
            "mainEntity": faqSections.spanish.faqData.map(({ question, answer }) => ({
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
                    "name": "Spanish Tutors In Dubai",
                    "item": "https://ignitetraininginstitute.com/spanish-tutor-in-dubai"
                }
            ]
        }
    ];
    // ----------------------------------------------------
    // 👆 END OF SCHEMA DEFINITION
    // ----------------------------------------------------

    // Relying on global LocomotiveScrollProvider from _app.js

    return (
        <>
            <SEO
                loadInnerStyles={true}
                title="Best Spanish Tutors In Dubai - IB, IGCSE, A-Level Support"
                description="We provide expert Spanish coaching in Dubai for IB, IGCSE, & A-Levels, helping students master the language & achieve top exam results"
                url="https://ignitetraininginstitute.com/spanish-tutor-in-dubai"
            />
            <Head>
<link
                    rel="preload"
                    href="/assets/subject-tutoring-m.webp"
                    as="image"
                    type="image/webp"
                    media="(max-width: 768px)"
                    fetchPriority="high"
                />
                <link
                    rel="preload"
                    href="/assets/subject-tutoring.webp"
                    as="image"
                    type="image/webp"
                    media="(min-width: 769px)"
                    fetchPriority="high"
                />
            </Head>
            {/* 2. RENDER THE SCHEMA COMPONENT, passing the combined array */}
            <JsonLd schema={spanishTutorsSchema} />

            <div
                className="innerpage page-content-padding"
                style={{ paddingTop: `${headerHeight}px` }}
            >
                <section className="hero-section" data-scroll-section>
                    <div className="hero-container">
                        {/* LCP Image moved here for immediate painting (SSR) */}
                        <picture className="hero-bg">
                            <source media="(max-width: 768px)" srcSet="/assets/subject-tutoring-m.webp" />
                            <img
                                src="/assets/subject-tutoring.webp"
                                alt="Spanish Tutors Background"
                                fetchPriority="high"
                                decoding="sync"
                                width="1200"
                                height="800"
                                className="hero-img"
                                style={{ opacity: 1, visibility: 'visible' }}
                            />
                        </picture>

                        {/* Interactive Content */}
                        <div className="row g-0 h-100">
                            <InfoCardLeft {...subjectPages.spanish} />
                        <InfoCardForm formConfig={subjectFormConfigs.spanish} />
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
              isolation: isolate; /* Creates stacking context */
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
                        <MarqueeBanner config={getMarqueeData('standard')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <OurApproach config={getOurApproachData('spanish')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <YearPlanner config={getYearPlannerData('spanish')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <SubjectSupport config={getSubjectSupportData('spanish')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <SubjectCard config={getSubjectCardData('spanish')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <SpeakingAndListening />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <ReviewsSection
                            testimonials={spanishReviews}
                            title="Hear It From Students and Parents Who Studied With Us"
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
                        <CourseGallery config={getCourseGalleryData('spanish')} />
                    </section>
                </LazySection>

                <LazySection>
                    <WhatWeOfferSection config={getWhatWeOfferData('spanish')} />
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <IgniteAchievementsSideBySide config={getSideBySideConfig('spanish')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <OurPromise config={getOurPromiseData('spanish')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <StartSteps config={getStartStepsData('spanish')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <CourseCentres
                            title="Learn Spanish Close to Home or School"
                            intro="Searching for Spanish classes near me? Visit either centre."
                        />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <SpanishTutorsFAQSection {...faqSections.spanish} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <Blog />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <Accordion {...accordionSections.spanish} />
                    </section>
                </LazySection>
            </div>
        </>
    );
};

export default SpanishTutorsInDubai;