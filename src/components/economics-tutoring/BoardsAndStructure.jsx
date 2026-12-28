const BOARDS = [
  {
    name: "Cambridge International",
    label: "IGCSE Economics 0455 and AS & A-Level Economics 9708",
    text: "Get a real grip on economics by working through theory, calculations, data questions and exam practice built for the Cambridge course.",
  },
  {
    name: "Pearson Edexcel",
    label: "International GCSE Economics (Edexcel 4EC1) and A-Level Economics A (9EC0)",
    text: "Learn how markets, government policy and the global economy work, then practise with questions matched to your International GCSE or A-Level specification.",
  },
  {
    name: "AQA",
    label: "A-Level Economics (7136)",
    text: "Look at how people, businesses and whole economies behave, while getting better at analysis, evaluation and long written answers.",
  },
];

const SPECIAL_CARDS = [
  {
    title: "IB Economics",
    label: "Higher Level (HL) and Standard Level (SL)",
    rows: [
      [
        "What you'll study",
        "Microeconomics, macroeconomics, the global economy and the basic ideas behind economics.",
      ],
      [
        "How you're assessed",
        "HL and SL students both sit Papers 1 and 2 and put together an Internal Assessment portfolio. If you're taking HL, there's also Paper 3, with number-based and policy questions.",
      ],
      [
        "How Ignite helps",
        "We help you get sharper with diagrams, real-world examples, essays and data-response answers, and plan your IA on your own.",
      ],
    ],
    linkPrefix: "Need wider Diploma Programme help? Meet our ",
    linkText: "IBDP tutors in Dubai",
    linkHref: "/courses/ibdp-tutors-in-dubai",
    linkSuffix: ".",
  },
  {
    title: "AP Economics",
    label: "AP Microeconomics and AP Macroeconomics",
    rows: [
      [
        "What you'll study",
        "Microeconomics is about consumers, firms and single markets. Macroeconomics zooms out to the whole economy, including inflation, national income and the policies that steer it.",
      ],
      [
        "How you're assessed",
        "Each AP Economics course has a separate exam, with both multiple-choice and free-response questions.",
      ],
      [
        "How Ignite helps",
        "You'll practise drawing graphs, working through calculations and writing well-organised answers for whichever AP course you've chosen.",
      ],
    ],
    linkPrefix: "If you need help with other AP subjects, visit our ",
    linkText: "AP tutoring in Dubai",
    linkHref: "/advanced-placements-tutors-in-dubai",
    linkSuffix: " page.",
  },
];

export default function BoardsAndStructure() {
  return (
    <section className="boardsStructure">
      <div className="container">
        <div className="bsHeader text-center">
          <div className="SubHeading testSubheading eyebrowTag">Exam Boards and Curriculum</div>
          <h2 className="testTitle">
            Economics Curricula We <span className="highlight">Teach in Dubai</span>
          </h2>
          <p className="bsIntro">
            Every exam board asks for something slightly different, so our Economics tutors in Dubai shape lessons around
            your syllabus and how you&apos;ll be tested. Whether you&apos;re doing IGCSE or a pre-university course,
            you&apos;ll learn to use what you know the way your exam expects.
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
              <p className="bsCardLink">
                {s.linkPrefix}
                <a href={s.linkHref}>{s.linkText}</a>
                {s.linkSuffix}
              </p>
            </article>
          ))}
        </div>

        <p className="bsLinks">
          Studying the British curriculum? Our{" "}
          <a href="/courses/igcse-tutors-in-dubai">IGCSE tutors in Dubai</a> and{" "}
          <a href="/courses/a-level-tutors-in-dubai">A Level tutors in Dubai</a> can give you extra subject support.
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
        .bsCardLink a, .bsLinks a { color: var(--blue-text); font-weight: 600; text-decoration: underline; }
        .bsLinks { color: #4d5568; font-size: 1rem; text-align: center; margin: 26px 0 0; }
        @media (max-width: 991px) { .bsBoards { grid-template-columns: 1fr; } .bsStages { grid-template-columns: 1fr; } }
        @media (max-width: 575px) { .boardsStructure { padding: 36px 0; } .bsCard, .bsStage { padding: 20px; } .bsIntro, .bsLinks { font-size: 14px; } }
      `}</style>
    </section>
  );
}
