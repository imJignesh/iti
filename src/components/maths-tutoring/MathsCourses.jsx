const MATHS_COURSES = [
  {
    category: "One-to-One",
    title: "Private Math Tutor in Dubai for One-to-One Lessons",
    description:
      "Lessons run at your pace. We check what you already know with a diagnostic, then plan around your school topics and exam dates.",
    highlights: [
      "A diagnostic before lessons begin",
      "Tailored study resources for your board",
      "Flexible timings, online or in person",
      "Progress tracking and regular tutor feedback",
    ],
    links: [{ label: "Private tutors in Dubai", href: "/private-tutors-in-dubai" }],
  },
  {
    category: "Years 10 & 11",
    title: "IGCSE and GCSE Maths Tuition",
    description:
      "Year 10 and Year 11 students prepare for Cambridge IGCSE (0580), Edexcel International (4MA1) or Additional Maths (0606).",
    highlights: [
      "Core and Extended content covered",
      "Exam-style questions and past papers",
      "Answers marked against the board mark scheme",
      "Online or at our Sheikh Zayed Road and JLT centres",
    ],
    links: [{ label: "See our IGCSE maths tutors", href: "/courses/igcse-tutors-in-dubai" }],
  },
  {
    category: "Years 12 & 13",
    title: "A Level Maths Tutors for AS and A2",
    description:
      "Year 12 and Year 13 students work with tutors who know Cambridge (9709), Edexcel IAL, AQA and OCR.",
    highlights: [
      "AS and A2 topics taught step by step",
      "Board-specific past paper practice",
      "Mark scheme guidance on how marks are won",
      "Feedback on every mistake",
    ],
    links: [{ label: "Meet our A Level maths tutors", href: "/courses/a-level-tutors-in-dubai" }],
  },
  {
    category: "IB MYP & DP",
    title: "IB Maths Tutors for AA and AI",
    description:
      "Tutoring covers Analysis and Approaches or Applications and Interpretation, at SL and HL, as well as MYP maths. Not sure which route fits?",
    highlights: [
      "AA and AI guidance matched to your degree plans",
      "SL and HL support",
      "An early start in DP1 to spread the workload",
      "Past paper practice as exams near",
    ],
    links: [
      { label: "IB maths tutors", href: "/courses/ibdp-tutors-in-dubai" },
      { label: "IB MYP maths", href: "/courses/myp-tutors-in-dubai" },
    ],
  },
  {
    category: "AP",
    title: "AP Maths Tutoring",
    description:
      "AP students work through calculus, statistics and problem solving with tutors who plan around the May exams.",
    highlights: [
      "At least four months of preparation before May",
      "Topic practice followed by exam-style questions",
      "Clear step-by-step explanations",
      "Online or in-person lessons",
    ],
    links: [
      {
        label: "Explore AP Calculus and Statistics tutors",
        href: "/advanced-placements-tutors-in-dubai",
      },
    ],
  },
];

export default function MathsCourses() {
  return (
    <section className="mathsCourses" aria-labelledby="maths-courses-title">
      <div className="sectionContainer">
        <div className="sectionIntro">
          <div className="SubHeading testSubheading eyebrowTag">COURSES</div>
          <h2 id="maths-courses-title" className="testTitle">
            Choose Your Maths Tuition <span className="highlight">Course</span> in Dubai
          </h2>
        </div>

        <div className="curriculumGrid">
          {MATHS_COURSES.map((item) => (
            <article className="curriculumCard" key={item.title}>
              <span className="cardCategory">{item.category}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="highlightsLabel">Key highlights:</div>
              <ul className="cardFormats">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <div className="cardLinks">
                {item.links.map((link) => (
                  <a href={link.href} key={link.href}>
                    <span>{link.label}</span>
                    <img
                      className="linkArrow"
                      src="/assets/rar.webp"
                      alt=""
                      width="25"
                      height="25"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <style jsx>{`
        .mathsCourses {
          padding: 40px 0;
          background: #fff;
        }

        .sectionContainer {
          width: 90vw;
          margin: 0 auto;
        }

        .sectionIntro {
          max-width: 820px;
          margin: 0 auto 40px;
          text-align: center;
        }

        .sectionIntro :global(.SubHeading) {
          margin: 0 auto 14px;
        }

        .curriculumGrid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
        }

        .curriculumCard {
          position: relative;
          display: flex;
          min-height: 235px;
          flex-direction: column;
          padding: 27px 30px;
          overflow: hidden;
          background: linear-gradient(105deg, rgba(230, 235, 252, 0.78), rgba(255, 255, 255, 0.96));
          border: 1px solid rgba(121, 190, 165, 0.52);
          border-radius: 18px;
          box-shadow: 0 12px 32px rgba(37, 35, 109, 0.08);
          transition: transform 180ms ease, box-shadow 180ms ease;
        }

        .curriculumCard::before {
          position: absolute;
          inset: 0 0 auto;
          height: 5px;
          background: linear-gradient(90deg, #08a990, #83cbb6);
          content: "";
        }

        .curriculumCard:hover {
          box-shadow: 0 18px 40px rgba(37, 35, 109, 0.14);
          transform: translateY(-4px);
        }

        .cardCategory {
          color: #078f7c;
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }

        .curriculumCard h3 {
          margin: 12px 0;
          color: #201d6d;
          font-size: 1.45rem;
          font-weight: 800;
          line-height: 1.25;
        }

        .curriculumCard p {
          margin: 0 0 16px;
          color: #4f526a;
          font-size: 1rem;
          line-height: 1.65;
        }

        .highlightsLabel {
          margin-bottom: 10px;
          color: #201d6d;
          font-size: 0.9rem;
          font-weight: 700;
        }

        .cardFormats {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 0 0 20px;
          padding: 0;
          list-style: none;
        }

        .cardFormats li {
          padding: 6px 12px;
          color: #201d6d;
          background: #fff;
          border: 1px solid rgba(32, 29, 109, 0.18);
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .cardLinks {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: auto;
        }

        .cardLinks a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #078f7c;
          font-size: 0.95rem;
          font-weight: 700;
          text-decoration: none;
        }

        .cardLinks a:hover {
          text-decoration: underline;
        }

        @media (max-width: 991px) {
          .curriculumGrid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 575px) {
          .mathsCourses {
            padding: 24px 0;
          }

          .curriculumCard {
            padding: 22px 20px;
          }

          .curriculumCard h3 {
            font-size: 1.25rem;
          }
        }
      `}</style>
    </section>
  );
}
