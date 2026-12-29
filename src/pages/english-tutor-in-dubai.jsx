import LazySection from "@/components/LazySection";
import dynamic from "next/dynamic";
import Head from "next/head";
import SEO from "@/components/SEO";
import JsonLd from "@/components/JsonLd";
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
const BoardsAndStructure = dynamic(() => import('@/components/english-tutoring/BoardsAndStructure'));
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
// Renamed main component: SubjectTutoring -> EnglishTutorsInDubai
const EnglishTutorsInDubai = ({ headerHeight }) => {

    // ----------------------------------------------------
    // 👇 COMBINED JSON-LD SCHEMAS DEFINITION FOR THIS PAGE
    // ----------------------------------------------------
    const englishTutorsSchema = [
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqSections.english.faqData.map(({ question, answer }) => ({
                "@type": "Question",
                "name": question,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": answer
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
                    "name": "English Tutors in Dubai",
                    "item": "https://ignitetraininginstitute.com/english-tutor-in-dubai"
                }
            ]
        },
        {
            "@context": "https://schema.org",
            "@type": "Course",
            "@id": "https://ignitetraininginstitute.com/english-tutor-in-dubai",
            "name": "English Tutoring in Dubai (IB, IGCSE, A-Level, AP)",
            "description": "English tutoring in Dubai for IB (MYP and IBDP), IGCSE/GCSE, and A-Level students, with English preparation for ACT, AP, and UCAT. Lessons focus on writing, reading, and analysis, delivered online and in person at the Sheikh Zayed Road and JLT centres.",
            "url": "https://ignitetraininginstitute.com/english-tutor-in-dubai",
            "image": "https://ignitetraininginstitute.com/assets/subject-tutoring.webp",
            "educationalLevel": "Secondary and senior secondary (MYP, IGCSE/GCSE, A-Level, IBDP)",
            "educationalCredentialAwarded": "English support for IB, IGCSE/GCSE, A-Level, AP, ACT, and UCAT",
            "inLanguage": "en",
            "teaches": [
                "IB English (MYP)",
                "IB English (IBDP)",
                "IGCSE/GCSE English",
                "A-Level English",
                "ACT English",
                "AP English",
                "UCAT English"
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
                "audienceType": "Secondary and senior secondary students preparing for IB, IGCSE/GCSE, A-Level, AP, ACT, and UCAT English"
            },
            "hasCourseInstance": [
                {
                    "@type": "CourseInstance",
                    "name": "IB English Tutoring (MYP)",
                    "description": "English tutoring for IB Middle Years Programme students in Dubai, online and in person.",
                    "courseMode": ["Onsite", "Online"]
                },
                {
                    "@type": "CourseInstance",
                    "name": "IB English Tutoring (IBDP)",
                    "description": "English tutoring for IB Diploma Programme students in Dubai, online and in person.",
                    "courseMode": ["Onsite", "Online"]
                },
                {
                    "@type": "CourseInstance",
                    "name": "IGCSE/GCSE English Tutoring",
                    "description": "English tutoring for IGCSE and GCSE students in Dubai, online and in person.",
                    "courseMode": ["Onsite", "Online"]
                },
                {
                    "@type": "CourseInstance",
                    "name": "A-Level English Tutoring",
                    "description": "English tutoring for A-Level students in Dubai, online and in person.",
                    "courseMode": ["Onsite", "Online"]
                },
                {
                    "@type": "CourseInstance",
                    "name": "ACT English Tutoring",
                    "description": "ACT English section preparation in Dubai, online and in person.",
                    "courseMode": ["Onsite", "Online"]
                },
                {
                    "@type": "CourseInstance",
                    "name": "AP English Tutoring",
                    "description": "Advanced Placement English preparation in Dubai, online and in person.",
                    "courseMode": ["Onsite", "Online"]
                },
                {
                    "@type": "CourseInstance",
                    "name": "UCAT English Tutoring",
                    "description": "UCAT verbal and English preparation in Dubai, online and in person.",
                    "courseMode": ["Onsite", "Online"]
                }
            ],
            "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "bestRating": "5",
                "worstRating": "1",
                "reviewCount": "12"
            },
            "review": [
                {
                    "@type": "Review",
                    "author": { "@type": "Person", "name": "Genesis Tech" },
                    "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
                    "reviewBody": "I wanted to share my incredible experience with Ignite Training Institute! They have been absolutely amazing in coaching my son. The team there took a personal interest in his progress, helping him overcome challenges and building his confidence along the way. I highly recommend Ignite Training Institute to anyone looking for exceptional coaching. The teachers are outstanding and go the extra mile to provide individualized attention. Their dedication and support have made a remarkable difference in my son's educational journey.Keep up the great stuff, Ignite Training Institute! Your commitment to students' growth is truly commendable.",
                    "publisher": { "@type": "Organization", "name": "Google" }
                },
                {
                    "@type": "Review",
                    "author": { "@type": "Person", "name": "Kabir Kochhar" },
                    "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
                    "reviewBody": "One of the best Business and Economics teachers for the IB. They know exactly what is coming on the syllabus and do an amazing job at helping students. I have been working with them for the best part of my DP course so far, and I can say that whatever was hard to understand in school was explained to me within seconds. My grades have gone right up and I am on track for a great DP score all thanks to this guidance.",
                    "publisher": { "@type": "Organization", "name": "Google" }
                },
                {
                    "@type": "Review",
                    "author": { "@type": "Person", "name": "Nicole Morgan" },
                    "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
                    "reviewBody": "Sumit from Ignite went out of his way to arrange a tutor for my daughter on very short notice. The tutor was kind and competent and managed to quickly solve my daughter's doubt. Thank you! Highly recommend!",
                    "publisher": { "@type": "Organization", "name": "Google" }
                },
                {
                    "@type": "Review",
                    "author": { "@type": "Person", "name": "Sara Kerr" },
                    "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
                    "reviewBody": "really good tutoring sessions conducted. I'm a student going there myself and I really enjoy my Economics sessions with my tutor who really gives good resources and explains/condenses concepts really well. Lots of past paper practice and she's very good at essay planning as well. Overall, I really enjoy the sessions I've been receiving here.",
                    "publisher": { "@type": "Organization", "name": "Google" }
                },
                {
                    "@type": "Review",
                    "author": { "@type": "Person", "name": "Shivam Bakhda" },
                    "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
                    "reviewBody": "The institute has always been extremely helpful. I am able to take A Level Economics outside of school and still excel, already achieving 2 A’s in the first two AS papers and now aiming for A’s in P3 and P4. Additionally, I am also able to improve my Business Studies skills",
                    "publisher": { "@type": "Organization", "name": "Google" }
                },
                {
                    "@type": "Review",
                    "author": { "@type": "Person", "name": "Priya Nair" },
                    "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
                    "reviewBody": "I highly recommend the services offered by Ignite. The support for A-Level Economics and Business was friendly and extremely helpful. Thanks to this guidance, I achieved a newfound sense of confidence for my exams and was able to study in a structured and effective way. The rest of the staff was great too, from Ahzeb to Saif.",
                    "publisher": { "@type": "Organization", "name": "Google" }
                },
                {
                    "@type": "Review",
                    "author": { "@type": "Person", "name": "Tamanna Iyyani" },
                    "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
                    "reviewBody": "As a student that has completed my A-levels with Ignite, I can say that my experience with the teachers and faculty has been amazing. Ignite provided me with a supportive environment where I really benefitted learning from kind and passionate teachers. Overall, it was a place I could fully explore and excel in my academic pursuits and I believe has set me up well for university and my life ahead",
                    "publisher": { "@type": "Organization", "name": "Google" }
                },
                {
                    "@type": "Review",
                    "author": { "@type": "Person", "name": "Saraswathy Ramachandran" },
                    "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
                    "reviewBody": "We had a wonderful experience with Ignite training institute. My daughter got very good support from her teacher Mr Abdul for her A level Further Math course. He taught all concepts clearly and cleared her doubts",
                    "publisher": { "@type": "Organization", "name": "Google" }
                },
                {
                    "@type": "Review",
                    "author": { "@type": "Person", "name": "Zeynep Inan" },
                    "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
                    "reviewBody": "I have been taking lessons at Ignite Training Institute for around three years. I have taken lessons for IGCSE science and math which has helped me achieve top grades. I have also taken lessons for IB math, biology, and Spanish. With the help of my trainers, I was able to achieve a good predicted and final exam grade which allowed me get offers from top universities in the UK such as UCL and University of Edinburgh.",
                    "publisher": { "@type": "Organization", "name": "Google" }
                },
                {
                    "@type": "Review",
                    "author": { "@type": "Person", "name": "Mahad Waheed" },
                    "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
                    "reviewBody": "Ignite institute has been a great experience. Especially with the mentors level of experience being very knowledgeable across IB.",
                    "publisher": { "@type": "Organization", "name": "Google" }
                },
                {
                    "@type": "Review",
                    "author": { "@type": "Person", "name": "Nimit Dedhia" },
                    "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
                    "reviewBody": "Highly recommend Ignite! My academic success is certainty a testament to their aim for excellence. The teaching provided was exceptional. The expertise and dedication made learning enjoyable and effective. The personalised approach tailored to my learning style was invaluable.",
                    "publisher": { "@type": "Organization", "name": "Google" }
                },
                {
                    "@type": "Review",
                    "author": { "@type": "Person", "name": "Ben Dunatov" },
                    "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
                    "reviewBody": "Great tutoring service! Perfect for struggling GCSE students.",
                    "publisher": { "@type": "Organization", "name": "Google" }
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
        }
    ];
    // ----------------------------------------------------
    // 👆 END OF SCHEMA DEFINITION
    // ----------------------------------------------------

    // Relying on global LocomotiveScrollProvider from _app.js

    return (
        <>
            <SEO
                loadInnerStyles={true} title="Best English Tutors In Dubai - IB, IGCSE, A-Level, & AP" description="Acquire language efficiency with top-rated English tutors in Dubai for IB, IGCSE, A-Level, & AP exam prep. Learn with 1K+ advanced resources" url="https://ignitetraininginstitute.com/english-tutor-in-dubai" />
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
            <JsonLd schema={englishTutorsSchema} />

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
                                alt="English Tutors Background"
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
                            <InfoCardLeft {...subjectPages.english} />
                        <InfoCardForm formConfig={subjectFormConfigs.english} />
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
                        <OurApproach config={getOurApproachData('english')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <YearPlanner config={getYearPlannerData('english')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <SubjectSupport config={getSubjectSupportData('english')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <SubjectCard config={getSubjectCardData('english')} />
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
                            title="What families say about learning at Ignite"
                        />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <Trainers
                            trainers={getTrainersData("english-tutoring")}
                            title="Who will work with your child on their English?"
                        />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <CourseGallery config={getCourseGalleryData('english')} />
                    </section>
                </LazySection>

                <LazySection>
                    <WhatWeOfferSection config={getWhatWeOfferData('english')} />
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <IgniteAchievementsSideBySide config={getSideBySideConfig('english')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <OurPromise config={getOurPromiseData('english')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <StartSteps config={getStartStepsData('english')} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <CourseCentres
                            title="Where to find our English tutors in Dubai"
                            intro="Choose the centre that fits your school run, or book a one-to-one lesson online."
                        />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <FAQSection {...faqSections.english} />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <SharedBlog title="English revision guides for your child" />
                    </section>
                </LazySection>

                <LazySection>
                    <section data-scroll-section>
                        <Accordion {...accordionSections.english} />
                    </section>
                </LazySection>
            </div>
        </>
    );
};

export default EnglishTutorsInDubai;