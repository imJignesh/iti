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
const BoardsAndStructure = dynamic(() => import('@/components/accounting-tutoring/BoardsAndStructure'));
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
// Renamed main component: SubjectTutoring -> AccountingTutorsInDubai
const AccountingTutorsInDubai = ({ headerHeight }) => {

    // ----------------------------------------------------
    // 👇 COMBINED JSON-LD SCHEMAS DEFINITION FOR THIS PAGE
    // ----------------------------------------------------
    const accountingTutorsSchema = [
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
                "name": "Accounting Tutors In Dubai",
                "item": "https://ignitetraininginstitute.com/accounting-tutor-in-dubai/"
            }]
        },
        {
            "@context": "http://schema.org",
            "@type": "Organization",
            "name": "Ignite Training Institute - Accounting Tutors In Dubai",
            "url": "https://ignitetraininginstitute.com/accounting-tutor-in-dubai/",
            "logo": "https://ignitetraininginstitute.com/wp-content/uploads/2023/02/ignitefinallogos_1.svg",
            "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "63",
                "bestRating": "5",
                "author": {
                    "@type": "Organization",
                    "name": "Google",
                    "sameAs": "https://www.google.com/"
                },
                "url": "https://www.google.com/maps/place/Ignite+Training+Institute/@25.2166721,55.2777655,15z/data=!4m6!3m5!1s0x3e5f43b8f8e29eb3:0x44b31b9a92cc00dc!8m2!3d25.2166721!4d55.2777655!16s%2Fg%2F11gng101r0"
            }
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqSections.accounting.faqData.map(({ question, answer }) => ({
                "@type": "Question",
                "name": question,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": answer
                }
            }))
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
                title="Accounting Tutors In Dubai - IGCSE & A-Level Support"
                description="Learn with accounting tutors in Dubai, specializing in IGCSE & A-Level. Benefit from personalized support, structured learning plans, & study resources"
                url="https://ignitetraininginstitute.com/accounting-tutor-in-dubai"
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
            <JsonLd schema={accountingTutorsSchema} />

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
                                alt="Accounting Tutors Background"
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
                            <InfoCardLeft {...subjectPages.accounting} />
                        <InfoCardForm formConfig={subjectFormConfigs.accounting} />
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
                        <OurApproach config={getOurApproachData('accounting')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <YearPlanner config={getYearPlannerData('accounting')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <SubjectSupport config={getSubjectSupportData('accounting')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <SubjectCard config={getSubjectCardData('accounting')} />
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
                            title="What Families Say About Learning at Ignite"
                        />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <Trainers
                            trainers={getTrainersData("accounting-tutoring")}
                            title="Learn With an Experienced Accounting Tutor"
                        />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <CourseGallery config={getCourseGalleryData('accounting')} />
                    </section>
                </LazySection>

                <LazySection>
                    <WhatWeOfferSection config={getWhatWeOfferData('accounting')} />
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <IgniteAchievementsSideBySide config={getSideBySideConfig('accounting')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <OurPromise config={getOurPromiseData('accounting')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <StartSteps config={getStartStepsData('accounting')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <CourseCentres
                            title="Find Our Accounting Tutors in Dubai"
                            intro="If you have been searching for &quot;accounting tutors near me&quot;, you can access face-to-face lessons at either of our Dubai centres or choose online tutoring."
                        />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <FAQSection {...faqSections.accounting} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <SharedBlog title="Useful Reading for Accounting Students and Parents" />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <Accordion {...accordionSections.accounting} />
                    </section>
                </LazySection>
            </div>
        </>
    );
};

export default AccountingTutorsInDubai;