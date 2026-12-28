const CURRICULA = [
  {
    category: "IB", title: "IB Diploma (IBDP)", years: "Grades 11 and 12",
    description: "Our JLT tutors teach to the IBO syllabus, with one-to-one or small-group lessons in person or online. Students practise with past papers and receive written updates on their progress.",
    links: [{ label: "IBDP tutors in Dubai", href: "/courses/ibdp-tutors-in-dubai" }],
  },
  {
    category: "IB", title: "IB MYP", years: "Grades 6 to 10",
    description: "Our MYP tutors make sure each concept is properly understood before moving on, so students feel ready for their school assessments. Lessons take place at our Jumeirah Lake Towers centre or online.",
    links: [{ label: "IB MYP tutors", href: "/courses/myp-tutors-in-dubai" }],
  },
  {
    category: "British curriculum", title: "IGCSE and GCSE", years: "Years 9 to 11",
    description: "Our private tutors in JLT Dubai know the main exam boards well, including Cambridge CAIE, Pearson Edexcel and AQA. We start by closing gaps in understanding, then practise past papers and check answers against the official mark scheme.",
    links: [{ label: "IGCSE tutors in Dubai", href: "/courses/igcse-tutors-in-dubai" }],
  },
  {
    category: "British curriculum", title: "A-Levels", years: "Years 12 and 13",
    description: "Tutors teach to your child's A-Level exam board and concentrate on the topics they find hardest. Timed practice and mark-scheme review show exactly where marks are being lost. You can choose one-to-one sessions or a small group, and try a free demo class first.",
    links: [{ label: "A Level tutors in Dubai", href: "/courses/a-level-tutors-in-dubai" }],
  },
  {
    category: "American curriculum", title: "AP and ACT", years: "American curriculum and standardised tests",
    description: "We help students prepare for College Board AP exams and the ACT, in person or online. ACT lessons cover English, Maths, Reading, Science and the optional Writing section.",
    links: [{ label: "AP tutoring in Dubai", href: "/advanced-placements-tutors-in-dubai" }],
  },
  {
    category: "Flexible learning", title: "Homeschooling (Private Candidates)",
    description: "Students preparing privately for IGCSE, A-Level, IB or AP exams are taught the whole syllabus across the academic year, with progress checks set around their exam dates. The same support suits students retaking a single paper and families who move mid-year.",
    links: [{ label: "Homeschooling support", href: "/courses/homeschooling-tutors-in-dubai" }],
  },
];

const SUBJECTS = [
  ["Maths", "/maths-tutor-in-dubai"],
  ["Physics", "/physics-tutor-in-dubai"],
  ["Chemistry", "/chemistry-tutor-in-dubai"],
  ["Biology", "/biology-tutor-in-dubai"],
  ["English", "/english-tutor-in-dubai"],
  ["Computer Science", "/computer-science-tutor-in-dubai"],
  ["Economics", "/economics-tutor-in-dubai"],
  ["Business Studies", "/business-studies-tutor-in-dubai"],
  ["Psychology", "/psychology-tutor-in-dubai"],
  ["Psychology", "/psychology-tutor-in-dubai"],
  ["Accounting", "/accounting-tutor-in-dubai"],
  ["French", "/french-tutor-in-dubai"],
  ["Spanish", "/spanish-tutor-in-dubai"],
];

export default function GmbWhatWeTeach() {
  return (
    <section className="whatWeTeach" aria-labelledby="what-we-teach-title">
      <div className="sectionContainer">
        <div className="sectionIntro">
          <h2 className="SubHeading">SUBJECTS AND CURRICULA</h2>
          <h3 id="what-we-teach-title" className="testTitle">
            Find the Right Programme for <span className="highlight">Your Child&apos;s School</span>
          </h3>
          <p>
            We teach six programmes at our Jumeirah Lake Towers centre, and each one is also available online. Choose your child&apos;s curriculum below to see the year groups, subjects and support on offer.
          </p>
        </div>

        <div className="curriculumGrid">
          {CURRICULA.map((item) => (
            <article className="curriculumCard" key={item.title}>
              <span className="cardCategory">{item.category}</span>
              <h3>{item.title}</h3>
              {item.years && <p className="cardYears">{item.years}</p>}
              <p>{item.description}</p>
              {item.subjects && <p className="cardSubjects">{item.subjects}</p>}
              {item.formats && (
                <ul className="cardFormats">
                  {item.formats.map((format) => (
                    <li key={format}>{format}</li>
                  ))}
                </ul>
              )}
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

        <div className="subjectsBlock">
          <h3>Not sure about the curriculum? Start with the subject.</h3>
          <nav className="subjectLinks" aria-label="Tutoring subjects">
            {SUBJECTS.map(([label, href]) => (
              <a href={href} key={href}>{label}</a>
            ))}
          </nav>
        </div>

        <p className="teachNote">
          Need help with numbers first? Our <a href="/maths-tutor-in-dubai">maths tutor in Dubai</a> page explains how we teach it.
        </p>
      </div>

      <style jsx>{`
        .whatWeTeach {
          padding: 70px 0;
          background: #fff;
        }

        .sectionContainer {
          width: 90vw;
          margin: 0 auto;
        }

        .sectionIntro {
          max-width: none;
          margin: 0 auto 40px;
          text-align: center;
        }

        .sectionIntro p {
          max-width: 60%;
          margin: 0 auto;
          color: var(--grey-text);
          font-size: 1vw;
          line-height: 1.5vw;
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
          margin: 12px 0 12px;
          color: #201d6d;
          font-size: 1.55rem;
          font-weight: 800;
          line-height: 1.25;
        }

        .curriculumCard p {
          margin: 0 0 20px;
          color: #4f526a;
          font-size: 1rem;
          line-height: 1.65;
        }

        .curriculumCard .cardYears {
          margin: -6px 0 10px;
          color: #078f7c;
          font-weight: 800;
        }

        .curriculumCard .cardSubjects {
          font-size: 0.95rem;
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

        .sectionIntro p a,
        .teachNote a {
          color: #078f7c;
          font-weight: 700;
          text-decoration: underline;
        }

        .teachNote {
          margin: 30px 0 0;
          color: #4f526a;
          text-align: center;
        }

        .cardLinks {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: auto;
        }

        .cardLinks a {
          display: inline-flex;
          min-height: 40px;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 7px 8px 7px 15px;
          color: #201d6d;
          background: linear-gradient(90deg, #a3caf5, #e7f6ff);
          border-radius: 30px;
          box-shadow: 1px 3px 7px rgba(38, 66, 149, 0.2);
          font-size: 0.82rem;
          font-weight: 800;
          letter-spacing: 0.02em;
          text-decoration: none;
          text-transform: uppercase;
          transition: filter 180ms ease, transform 180ms ease;
        }

        .cardLinks a:hover {
          filter: brightness(1.04);
          transform: translateY(-2px);
        }

        .linkArrow {
          display: block;
          width: 25px;
          height: 25px;
          flex: 0 0 25px;
          object-fit: contain;
          transition: transform 180ms ease;
        }

        .cardLinks a:hover .linkArrow {
          transform: translateX(3px);
        }

        .subjectsBlock {
          margin-top: 54px;
          padding-top: 38px;
          border-top: 1px solid rgba(40, 37, 112, 0.18);
        }

        .subjectsBlock h3 {
          margin: 0 0 22px;
          color: #201d6d;
          font-size: 1.35rem;
          font-weight: 800;
        }

        .subjectLinks {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .subjectLinks a {
          display: inline-flex;
          min-height: 44px;
          align-items: center;
          padding: 10px 20px;
          color: #201d6d;
          background: #fff;
          border: 1px solid rgba(121, 190, 165, 0.72);
          border-radius: 30px;
          font-size: 0.94rem;
          font-weight: 700;
          text-decoration: none;
          transition: color 180ms ease, background 180ms ease, transform 180ms ease;
        }

        .subjectLinks a:hover {
          color: #fff;
          background: #282570;
          transform: translateY(-2px);
        }

        @media (max-width: 991px) {
          .whatWeTeach {
            padding: 50px 0;
          }

          .sectionContainer {
            width: 92vw;
          }

          .sectionIntro p {
            max-width: 700px;
            font-size: 20px;
            line-height: 1.5;
          }

        }

        @media (max-width: 575px) {
          .whatWeTeach {
            padding: 50px 0;
          }

          .sectionContainer {
            width: 90vw;
          }

          .sectionIntro {
            margin-bottom: 30px;
          }

          .sectionIntro p {
            max-width: 100%;
            font-size: 14px;
            line-height: 22px;
          }

          .curriculumGrid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .curriculumCard {
            min-height: 0;
            padding: 22px 20px;
          }

          .curriculumCard h3 {
            margin: 8px 0;
            font-size: 1.35rem;
          }

          .curriculumCard p {
            margin-bottom: 16px;
            line-height: 1.55;
          }

          .cardLinks a {
            min-height: 38px;
            padding: 6px 7px 6px 13px;
            font-size: 0.76rem;
          }

          .linkArrow {
            width: 24px;
            height: 24px;
            flex-basis: 24px;
          }

          .subjectsBlock {
            margin-top: 40px;
            padding-top: 30px;
          }

          .subjectLinks {
            gap: 10px;
          }

          .subjectLinks a {
            min-height: 40px;
            padding: 8px 16px;
            font-size: 0.88rem;
          }
        }
      `}</style>
    </section>
  );
}
