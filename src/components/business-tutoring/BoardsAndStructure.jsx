const BOARDS = [
  {
    name: "Cambridge International",
    label: "Cambridge IGCSE and International AS/A Level Business",
    text: "Tutoring for Cambridge IGCSE Business Studies 0450 and 0986 (Business 0264 and 0774 from 2027) and International AS & A Level Business (9609).",
  },
  {
    name: "Pearson Edexcel",
    label: "International GCSE and A-Level Business",
    text: "Build your business knowledge, analysis skills and exam technique with lessons that match what your Pearson Edexcel Business qualification and its exams ask for.",
  },
  {
    name: "OxfordAQA",
    label: "International AS & A-Level Business",
    text: "Prepare for OxfordAQA Business examinations with curriculum-specific guidance, question practice and support in analysing and evaluating business decisions.",
  },
];

const SPECIAL_CARDS = [
  {
    title: "IB Business Management",
    label: "Standard Level (SL) & Higher Level (HL)",
    rows: [
      [
        "What It Covers",
        "Business organisation, marketing, finance and accounts, human resource management and operations management.",
      ],
      [
        "How It Is Assessed",
        "Written examinations and an Internal Assessment business research project. HL students also sit Paper 3.",
      ],
      [
        "How Ignite Helps",
        "Concept-based lessons, case study practice, quantitative questions, Internal Assessment guidance and curriculum-specific exam preparation.",
      ],
    ],
    footer: "Build the confidence to apply business knowledge to unfamiliar situations and examination questions.",
  },
  {
    title: "AP Business with Personal Finance",
    label: "Business Ideas and Practical Money Skills",
    rows: [
      [
        "What It Covers",
        "Starting a business, marketing, accounting, finance, management and making choices about your own money.",
      ],
      [
        "How It Is Assessed",
        "Students take an AP exam, which also tests what they learned through the Business Canvas Project.",
      ],
      [
        "How Ignite Helps",
        "We explain each topic clearly, show how it works in real businesses and help you with course ideas and assessment preparation.",
      ],
    ],
    footer: "Learn how business decisions and money principles work in real life.",
  },
];

export default function BoardsAndStructure() {
  return (
    <section className="boardsStructure">
      <div className="container">
        <div className="bsHeader text-center">
          <div className="SubHeading testSubheading eyebrowTag">Exam Boards &amp; Curriculum</div>
          <h2 className="testTitle">
            Business Studies Tuition for <span className="highlight">Top International Curricula</span>
          </h2>
          <p className="bsIntro">
            Our Business Studies tutors in Dubai plan each lesson around the qualification a student is taking, along
            with its syllabus and exam requirements. That way, students know what kind of questions their exam board
            will ask and how their answers will be marked.
          </p>
        </div>

        <div className="bsBoards">
          {BOARDS.map((b) => (
            <article className="bsCard" key={b.name}>
              <h3>{b.name}</h3>
              <span className="bsTag">{b.label}</span>
              <p>{b.text}</p>
            </article>
          ))}
        </div>

        <div className="bsStages">
          {SPECIAL_CARDS.map((s) => (
            <article className="bsStage" key={s.title}>
              <h3>{s.title}</h3>
              <span className="bsTag">{s.label}</span>
              <dl>
                {s.rows.map(([k, v]) => (
                  <div className="bsRow" key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              {s.footer && <p className="bsCardLink">{s.footer}</p>}
            </article>
          ))}
        </div>

        <p className="bsLinks">
          If you need more help with accounting rules and money calculations, you can also check out our{" "}
          <a href="/accounting-tutor-in-dubai">Accounting tutors in Dubai</a>.
        </p>
      </div>

      <style jsx>{`
        .boardsStructure { padding: 50px 0; }
        .bsHeader { max-width: 860px; margin: 0 auto 34px; }
        .bsIntro { color: #4d5568; font-size: 1rem; line-height: 1.6; margin: 10px 0 0; }
        .bsBoards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
        .bsCard, .bsStage { border: 1px solid #8fc4ff; border-radius: 22px; padding: 26px; background: #fff; }
        .bsCard h3, .bsStage h3 { color: var(--blue-text); font-size: clamp(1.1rem, 1.25vw, 1.35rem); font-weight: 700; line-height: 1.25; margin: 0 0 10px; }
        .bsTag { display: inline-block; background: #e7f6ff; color: var(--blue-text); border-radius: 30px; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.04em; padding: 5px 12px; margin-bottom: 12px; }
        .bsCard p { color: #4d5568; font-size: 1rem; line-height: 1.55; margin: 0; }
        .bsStages { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-top: 24px; }
        .bsStage dl { margin: 0; }
        .bsRow { padding: 12px 0; border-top: 1px solid #e3eefb; }
        .bsRow:first-child { border-top: 0; padding-top: 0; }
        .bsRow dt { color: #078f7c; font-size: 0.8rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 4px; }
        .bsRow dd { color: #4d5568; font-size: 1rem; line-height: 1.55; margin: 0; }
        .bsCardLink { color: #4d5568; font-size: 0.95rem; line-height: 1.5; margin: 14px 0 0; padding-top: 12px; border-top: 1px solid #e3eefb; }
        .bsLinks a { color: var(--blue-text); font-weight: 600; text-decoration: underline; }
        .bsLinks { color: #4d5568; font-size: 1rem; text-align: center; margin: 26px 0 0; }
        @media (max-width: 991px) { .bsBoards { grid-template-columns: 1fr; } .bsStages { grid-template-columns: 1fr; } }
        @media (max-width: 575px) { .boardsStructure { padding: 36px 0; } .bsCard, .bsStage { padding: 20px; } .bsIntro, .bsLinks { font-size: 14px; } }
      `}</style>
    </section>
  );
}
