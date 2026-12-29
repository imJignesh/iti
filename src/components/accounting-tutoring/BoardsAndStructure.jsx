const BOARDS = [
  {
    name: "Cambridge IGCSE Accounting",
    label: "0452 & 0985 (9–1)",
    text: "Develop bookkeeping skills, prepare accounts, verify financial records and interpret business performance.",
  },
  {
    name: "Pearson Edexcel International GCSE & IAL Accounting",
    label: "4AC1 | WAC11 & WAC12",
    text: "Prepare for International GCSE Accounting or International A Level Accounting (units WAC11 and WAC12), with support matched to the qualification.",
  },
  {
    name: "Cambridge International AS & A Level Accounting",
    label: "9706",
    text: "Build on accounting foundations through financial accounting, costing and the analysis of business information.",
  },
];

const SPECIAL_CARDS = [
  {
    title: "IGCSE Accounting",
    rows: [
      [
        "What it covers",
        "Recording transactions, checking accounts, preparing financial statements and interpreting ratios.",
      ],
      [
        "How it is assessed",
        "Written exam papers covering accounting knowledge, calculations and practical application.",
      ],
      [
        "How Ignite helps",
        "We teach you the topics, get you practising for your board, and go through your mistakes properly.",
      ],
    ],
  },
  {
    title: "AS & A Level Accounting",
    rows: [
      [
        "What it covers",
        "Here you get deeper into financial and management accounting, and what the numbers actually mean.",
      ],
      [
        "How it is assessed",
        "It's all written exams, and which papers or units you sit depends on your board.",
      ],
      [
        "How Ignite helps",
        "We keep lessons focused, practise exam questions with you and tell you how to improve your method and presentation.",
      ],
    ],
  },
];

export default function BoardsAndStructure() {
  return (
    <section className="boardsStructure">
      <div className="container">
        <div className="bsHeader text-center">
          <div className="SubHeading testSubheading eyebrowTag">EXAM BOARDS &amp; QUALIFICATIONS</div>
          <h2 className="testTitle">
            The Accounting Qualifications That Our <span className="highlight">Tutors in Dubai</span> Teach
          </h2>
          <p className="bsIntro">
            Our Accounting tutors in Dubai help students get ready for whatever syllabus they are on, so practice
            questions and feedback match their exam board.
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
          Comparing exam boards? Read our guide to the differences between Edexcel and Cambridge to understand which
          examination board your child follows and how its assessment structure differs.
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
        @media (max-width: 991px) { .bsBoards { grid-template-columns: 1fr; } .bsStages { grid-template-columns: 1fr; } }
        @media (max-width: 575px) { .boardsStructure { padding: 36px 0; } .bsCard, .bsStage { padding: 20px; } .bsIntro, .bsLinks { font-size: 14px; } }
      `}</style>
    </section>
  );
}
