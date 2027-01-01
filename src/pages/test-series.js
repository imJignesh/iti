import Head from 'next/head';
import dynamic from "next/dynamic";
import SEO from "@/components/SEO";
import JsonLd from "@/components/JsonLd";
import { pageSchemas } from "@/data/pageSchemas";
import InfoCardLeft from '@/components/shared/InfoCardLeft';
import InfoCardForm from '@/components/shared/InfoCardForm';
import { subjectPages, subjectFormConfigs } from '@/data/heroSubjects';
import LazySection from "@/components/LazySection";
import OurApproach from '@/components/shared/OurApproach';
import { getOurApproachData } from '@/data/ourApproachConfig';
const YearPlanner = dynamic(() => import('@/components/shared/YearPlanner'));
import SubjectSupport from '@/components/shared/SubjectSupport';
import { getSubjectSupportData } from '@/data/subjectSupportConfig';
import SubjectCard from '@/components/shared/SubjectCard';
import { getSubjectCardData } from '@/data/subjectCardConfig';
const BoardsAndStructure = dynamic(() => import('@/components/test-series/BoardsAndStructure'));
const MarqueeBanner = dynamic(() => import('@/components/shared/MarqueeBanner'));
import { getMarqueeData } from '@/data/marqueeConfig';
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
import FAQSection from '@/components/shared/FaqSection';
import { faqSections } from '@/data/faqSections';
import TutoringHeroSection from '@/components/test-series/BottomSub';
import Blog from '@/components/tutors/Blog';
import Accordion from '@/components/shared/Accordion';
import { accordionSections } from '@/data/accordionSections';

const testSeriesSchema = [
  pageSchemas["test-series"],
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqSections.testSeries.faqData.map(({ question, answer }) => ({
      "@type": "Question",
      "name": question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": answer,
      },
    })),
  },
];

const TestSeries = ({ headerHeight }) => {

    return (
        <>
            <Head>
                <link
                    rel="preload"
                    href="/assets/mobileact.webp"
                    as="image"
                    type="image/webp"
                    media="(max-width: 768px)"
                    fetchPriority="high"
                />
                <link
                    rel="preload"
                    href="/assets/act_bg_main.webp"
                    as="image"
                    type="image/webp"
                    media="(min-width: 769px)"
                    fetchPriority="high"
                />
            </Head>
            <JsonLd schema={testSeriesSchema} />
            <SEO
                loadInnerStyles={true}
                title="IGCSE, A-Level and IBDP Test Series in Dubai | Ignite"
                description="Join Ignite's test series in Dubai for IGCSE, A-Level and IBDP. Sit curriculum-specific papers, find weak areas early and improve your timing before finals."
                url="https://ignitetraininginstitute.com/test-series"
            />

            <div
                className='innerpage page-content-padding'
                style={{ paddingTop: `${headerHeight}px` }}
            >
                <section data-scroll-section className="hero-section" id="reserve-form-section">
                    <div className="hero-container">
                        <picture className="hero-bg">
                            <source media="(max-width: 768px)" srcSet="/assets/mobileact.webp" />
                            <img
                                src="/assets/act_bg_main.webp"
                                alt="Test Series Background"
                                fetchPriority="high"
                                width="1200"
                                height="800"
                                className="hero-img"
                                style={{ opacity: 1, visibility: 'visible' }}
                            />
                        </picture>

                        <div className="row g-0 h-100">
                            <InfoCardLeft {...subjectPages.testSeries} />
                            <InfoCardForm formConfig={subjectFormConfigs.testSeries} />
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
                        <OurApproach config={getOurApproachData('testSeries')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <YearPlanner config={getYearPlannerData('testSeries')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <SubjectSupport config={getSubjectSupportData('testSeries')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <SubjectCard config={getSubjectCardData('test-series')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <BoardsAndStructure />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <MarqueeBanner config={getMarqueeData('testSeries')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <ReviewsSection
                            testimonials={getReviewsData("homeCopy")}
                            title="Ignite Training Institute – Trusted By Students & Parents"
                        />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <Trainers trainers={getTrainersData("tutors")} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <CourseGallery config={getCourseGalleryData('testSeries')} />
                    </section>
                </LazySection>

                <LazySection>
                    <WhatWeOfferSection config={getWhatWeOfferData('testSeries')} />
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <IgniteAchievementsSideBySide config={getSideBySideConfig('test-series')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <OurPromise config={getOurPromiseData('testSeries')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <StartSteps config={getStartStepsData('testSeries')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <CourseCentres
                            title="Our Learning Centres In Dubai"
                            intro="Students can experience in-person mock examinations at Ignite's Dubai centres, with timed assessments conducted in a supervised environment."
                        />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <FAQSection {...faqSections.testSeries} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <TutoringHeroSection />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <Blog />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <Accordion {...accordionSections.testSeries} />
                    </section>
                </LazySection>
            </div>
        </>
    );
};

export default TestSeries;
