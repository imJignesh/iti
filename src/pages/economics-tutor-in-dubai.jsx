import LazySection from "@/components/LazySection";
import dynamic from "next/dynamic";
import Head from "next/head";
import JsonLd from "@/components/JsonLd";
import SEO from "@/components/SEO";
const MarqueeBanner = dynamic(() => import('@/components/shared/MarqueeBanner'));
import { getMarqueeData } from '@/data/marqueeConfig';
import Accordion from '@/components/shared/Accordion';
import { accordionSections } from '@/data/accordionSections';
import InfoCardLeft from '@/components/shared/InfoCardLeft';
import InfoCardForm from '@/components/shared/InfoCardForm';
import { subjectPages, subjectFormConfigs } from '@/data/heroSubjects';
import OurApproach from '@/components/shared/OurApproach';
import { getOurApproachData } from '@/data/ourApproachConfig';
const YearPlanner = dynamic(() => import('@/components/shared/YearPlanner'));
import SubjectSupport from '@/components/shared/SubjectSupport';
import { getSubjectSupportData } from '@/data/subjectSupportConfig';
import SubjectCard from '@/components/shared/SubjectCard';
import { getSubjectCardData } from '@/data/subjectCardConfig';
const BoardsAndStructure = dynamic(() => import('@/components/economics-tutoring/BoardsAndStructure'));
import ReviewsSection from '@/components/shared/ReviewsSection';
import { getReviewsData } from '@/data/reviewsData';
const Trainers = dynamic(() => import('@/components/shared/Trainers'));
import { getTrainersData } from '@/data/trainersData';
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
import SharedBlog from '@/components/SharedBlog';
import FAQSection from '@/components/shared/FaqSection';
import { faqSections } from '@/data/faqSections';
//comment
// Renamed main component: SubjectTutoring -> EconomicsTutorsInDubai
const EconomicsTutorsInDubai = ({ headerHeight }) => {

    // ----------------------------------------------------
    // 👇 COMBINED JSON-LD SCHEMAS DEFINITION FOR THIS PAGE
    // ----------------------------------------------------
    const economicsTutorsSchema = [
        {
            "@context": "https://schema.org/",
            "@type": "BreadcrumbList",
            "itemListElement": [{
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://ignitetraininginstitute.com/"
            }, {
                "@type": "ListItem",
                "position": 2,
                "name": "Courses",
                "item": "https://ignitetraininginstitute.com/courses/"
            }, {
                "@type": "ListItem",
                "position": 3,
                "name": "Economics Tutors In Dubai",
                "item": "https://ignitetraininginstitute.com/economics-tutor-in-dubai/"
            }]
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqSections.economics.faqData.map(({ question, answer }) => ({
                "@type": "Question",
                "name": question,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": answer
                }
            }))
        },
        {
            "@context": "http://schema.org",
            "@type": "Organization",
            "name": "Ignite Training Institute - Economics Tutors In Dubai",
            "url": "https://ignitetraininginstitute.com/economics-tutor-in-dubai/",
            "logo": "https://ignitetraininginstitute.com/wp-content/uploads/2023/02/ignitefinallogos_1.svg",
            "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "79",
                "bestRating": "5",
                "author": {
                    "@type": "Organization",
                    "name": "Google",
                    "sameAs": "https://www.google.com/"
                },
                "url": "https://www.google.com/maps/place/Ignite+Training+Institute/@25.2166721,55.2777655,15z/data=!4m6!3m5!1s0x3e5f43b8f8e29eb3:0x44b31b9a92cc00dc!8m2!3d25.2166721!4d55.2777655!16s%2Fg%2F11gng101r0"
            }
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
                title="Economics Tutors In Dubai For IB, IGCSE, A-Level, & AP"
                description="Find an economics tutor in Dubai for IB, IGCSE, A-Level and AP. Build concepts and exam technique at our centres or online. Book a free demo class with Ignite."
                url="https://ignitetraininginstitute.com/economics-tutor-in-dubai"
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
            <JsonLd schema={economicsTutorsSchema} />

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
                                alt="Economics Tutors Background"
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
                            <InfoCardLeft {...subjectPages.economics} />
                        <InfoCardForm formConfig={subjectFormConfigs.economics} />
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
                        <OurApproach config={getOurApproachData('economics')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <YearPlanner config={getYearPlannerData('economics')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <SubjectSupport config={getSubjectSupportData('economics')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <SubjectCard config={getSubjectCardData('economics')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <BoardsAndStructure />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <MarqueeBanner config={getMarqueeData('standard')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <ReviewsSection
                            testimonials={getReviewsData("homeCopy")}
                            title="How Ignite's Students Feel About Their Economics Tutoring"
                        />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <Trainers
                            trainers={getTrainersData("economics-tutoring")}
                            title="Meet Your Experienced Economics Tutors in Dubai"
                        />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <CourseGallery config={getCourseGalleryData('economics')} />
                    </section>
                </LazySection>

                <LazySection>
                    <WhatWeOfferSection config={getWhatWeOfferData('economics')} />
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <IgniteAchievementsSideBySide config={getSideBySideConfig('economics')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <OurPromise config={getOurPromiseData('economics')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <StartSteps config={getStartStepsData('economics')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <CourseCentres
                            title="Study Economics With Us in Dubai"
                            intro="You can sit down with our Economics tutors in Dubai at either of our two learning centres, or learn online if getting here is tricky."
                        />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <FAQSection {...faqSections.economics} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <SharedBlog title="Study Smarter With Economics Resources and Exam Tips" />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <Accordion {...accordionSections.economics} />
                    </section>
                </LazySection>
            </div>
        </>
    );
};

export default EconomicsTutorsInDubai;