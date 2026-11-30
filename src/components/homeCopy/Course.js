// components/home/Course.js
import React, { useState } from "react";
import Image from "next/image";
// Import the Course module styles
import styles from '@/styles/home-copy/Course.module.css';

const courseData = [
    {
        number: "01.",
        title: "IBDP",
        label: "IBDP",
        subtitle: "International Baccalaureate Diploma Programme",
        details: ["Online & In-Person"],
        img: "/images/course-bg1.webp",
        link: "/courses/ibdp-tutors-in-dubai",
        text: "Our IBDP tutors support Grades 11 and 12 at HL and SL, including IAs, the Extended Essay and TOK, with one-to-one and small-group finals preparation.",
        cta: "IBDP tutors in Dubai",
    },
    {
        number: "02.",
        title: "IB MYP",
        label: "IB MYP",
        subtitle: "Middle Years Programme",
        details: ["Online & In-Person"],
        img: "/images/course-bg2.webp",
        link: "/courses/myp-tutors-in-dubai",
        text: "Our IB MYP tutors support Grades 6 to 10 in maths, sciences, languages and the personal project, with final eAssessment preparation in groups.",
        cta: "IB MYP tutors",
    },
    {
        number: "03.",
        title: "A-Levels",
        label: "A-Levels",
        subtitle: "Advanced Levels",
        details: ["Online & In-Person"],
        img: "/images/course-bg3.webp",
        link: "/courses/a-level-tutors-in-dubai",
        text: "Our A-Level tutors support Years 12 and 13 through AS and A2, with past papers, mock exams and customised resit preparation courses.",
        cta: "A-Level tutors in Dubai",
    },
    {
        number: "04.",
        title: "IGCSE",
        label: "IGCSE",
        subtitle: "International General Certificate Of Secondary Education",
        details: ["Online & In-Person"],
        img: "/images/course-bg4.webp",
        link: "/courses/igcse-tutors-in-dubai",
        text: "Our IGCSE tutors teach Years 9 to 11 to your exam board, Cambridge, Edexcel or AQA, with one-to-one tutoring and finals preparation.",
        cta: "IGCSE tutors in Dubai",
    },
    {
        number: "05.",
        title: "Homeschooling",
        label: "Homeschooling",
        subtitle: "Private Candidacy",
        details: ["Online & In-Person"],
        img: "/images/course-bg5.webp",
        link: "/courses/homeschooling-tutors-in-dubai",
        text: "Our homeschooling tutors offer structured support for homeschooled students and private candidates.",
        cta: "Homeschooling support",
    },
];

const Course = () => {
    const [hovered, setHovered] = useState(3);

    return (
        // Apply local module class
        <section className={styles.courseSection}>
            <div className="container">
                {/* Apply local module class */}
                <div className={styles.courseHeadings}>
                    <div
                        data-scroll
                        data-scroll-class="is-inview"

                        className="fade-in-section"
                        style={{ "--reveal-delay": "0.1s" }}
                    >
                        {/* Same eyebrow style as the hero */}
                        <div className={styles.eyebrow}>Tutoring Programs</div>
                    </div>
                    <div
                        data-scroll
                        data-scroll-class="is-inview"

                        className="fade-in-section"
                        style={{ "--reveal-delay": "0.2s" }}
                    >
                        {/* Apply local module class. Global class used as string */}
                        <h2 className={styles.courseTitle}>
                            Exam Preparation Centre in Dubai for <span className="highlight">International Curriculums</span>
                        </h2>
                    </div>
                    <div
                        data-scroll
                        data-scroll-class="is-inview"

                        className="fade-in-section"
                        style={{ "--reveal-delay": "0.2s" }}
                    >
                        {/* Global element, styles applied via :global(p) in module */}
                        <p>
                            Aiming for top scores or a stronger base? Ignite’s courses help you get there with expert tutors in Dubai.
                        </p>
                    </div>
                </div>

                <div
                    data-scroll
                    data-scroll-class="is-inview"

                    className={styles.courseInner}
                    style={{ "--reveal-delay": "0.2s" }}
                >
                    {courseData.map((card, idx) => {
                        const isActive = hovered === idx;
                        return (
                            <div
                                data-scroll
                                data-scroll-class="is-inview"

                                // Apply local module classes
                                className={isActive ? styles.mainCard : styles.sideCard}
                                style={{ "--reveal-delay": `${0.3 + idx * 0.25}s`, background: "none" }}
                                key={idx}
                                onMouseEnter={() => setHovered(idx)}
                            >
                                {/* Apply local module class */}
                                <span className={styles.cardNumber}>{card.number}</span>
                                {/* Apply local module class */}
                                <h3 className={styles.cardTitle}>{card.title}</h3>
                                {/* Apply local module class */}
                                {/* <div
                                    className={styles.cardBg}
                                    style={{ backgroundImage: `url('${card.img}')` }}
                                /> */}
                                <div className={styles.cardBg}>
                                    <Image
                                        src={card.img}
                                        alt={`${card.title} course background`}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        loading="lazy"
                                    />
                                </div>
                                <div
                                    // Combine local module classes
                                    className={
                                        (isActive ? styles.mainCardContent : styles.sideCardContent) +
                                        " " +
                                        (isActive ? styles.activeOverlay : styles.inactiveOverlay)
                                    }
                                >
                                    <div>
                                        {/* Apply local module class */}
                                        <div className={styles.mainCardLabel}>{card.label}</div>
                                        {/* Apply local module class */}
                                        <h3 className={styles.mainCardTitle}>{card.subtitle}</h3>
                                    </div>
                                    <p className={styles.mainCardText}>{card.text}</p>
                                    {/* Apply local module class */}
                                    <div className={styles.mainCardDetails}>
                                        {card.details.map((d, i) => (
                                            <span key={i}>{d}</span>
                                        ))}
                                    </div>
                                    <a href={card.link} className={`buttonSkyBlue ${styles.mainCardBtn}`}>
                                        {card.cta}{" "}
                                        <Image
                                                src="/images/right-arrow-blue.webp"
                                                width={40}
                                                height={40}
                                                quality={100}
                                                loading="lazy"
                                                alt="right arrow"
                                            />
                                    </a>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Course;
