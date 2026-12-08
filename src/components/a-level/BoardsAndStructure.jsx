// A Level page: exam boards and AS vs A2 structure.
// Facts here (series, unit/linear format) must be checked against each board's website before this goes live.
const BOARDS = [
  {
    name: "Cambridge International (CAIE)",
    label: "Cambridge International AS & A Level",
    text: "Students sit AS papers at the end of Year 12 and A2 papers at the end of Year 13. AS can also count as a stand-alone qualification. Exams run in the May/June and October/November series.",
  },
  {
    name: "Pearson Edexcel (IAL and GCE)",
    label: "International A Level (IAL) and UK GCE",
    text: "IAL is unit-based, so students can plan which units to sit and resit units where needed. Some Dubai schools follow the UK GCE version instead. We tutor both.",
  },
  {
    name: "OxfordAQA",
    label: "OxfordAQA International AS & A-level",
    text: "The international A-level from Oxford University Press and AQA. Past papers, mark schemes and command terms are different from Edexcel and Cambridge, so tutoring is matched to this board.",
  },
];

const STAGES = [
  {
    title: "AS Level (Year 12)",
    rows: [
      ["What it covers", "Foundation content for each subject, studied across the first year."],
      ["How it is assessed", "Externally marked AS papers at the end of Year 12. Results feed predicted grades."],
      ["How Ignite helps", "AS Year 12 group programme or one-to-one tutoring, plus the AS Level Summer Head Start for Year 11 students."],
    ],
  },
  {
    title: "A2 / A Level (Year 13)",
    rows: [
      ["What it covers", "Deeper A2 content that builds on AS and ties topics together."],
      ["How it is assessed", "Final A2 papers in May/June. UCAS deadlines come before the exams: 14 January for most UK universities, 15 October for Oxbridge and medicine."],
      ["How Ignite helps", "A Levels Year 13 groups from the autumn mocks, one-to-one tutoring, and the October/November Resit Success Program."],
    ],
  },
];

export default function BoardsAndStructure() {
  return (
    <section className="boardsStructure">
      <div className="container">
        <div className="bsHeader text-center">
          <div className="SubHeading testSubheading eyebrowTag">EXAM BOARDS &amp; STRUCTURE</div>
          <h2 className="testTitle">
            A-Level Exam Boards We Tutor In Dubai: <span className="highlight">Cambridge, Edexcel &amp; OxfordAQA</span>
          </h2>
          <p className="bsIntro">
            Every board sets its own papers and mark schemes, so your child is matched with an A-Level tutor who
            works with their exact board and subject. Not sure which board your school uses? Our team can check it
            with you before the first lesson.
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
          {STAGES.map((s) => (
            <article className="bsStage" key={s.title}>
              <h3>{s.title}</h3>
              <dl>
                {s.rows.map(([k, v]) => (
                  <div className="bsRow" key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <p className="bsLinks">
          Comparing boards? Read{" "}
          <a href="/blog/what-is-the-difference-between-edexcel-and-cambridge">the difference between Edexcel and Cambridge</a>.
          Studying A-Levels outside a school? See our{" "}
          <a href="/courses/homeschooling-tutors-in-dubai">homeschooling and private candidate support</a>.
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
        .bsLinks { color: #4d5568; font-size: 1rem; text-align: center; margin: 26px 0 0; }
        .bsLinks a { color: var(--blue-text); font-weight: 600; text-decoration: underline; }
        @media (max-width: 991px) { .bsBoards { grid-template-columns: 1fr; } .bsStages { grid-template-columns: 1fr; } }
        @media (max-width: 575px) { .boardsStructure { padding: 36px 0; } .bsCard, .bsStage { padding: 20px; } .bsIntro, .bsLinks { font-size: 14px; } }
      `}</style>
    </section>
  );
}
