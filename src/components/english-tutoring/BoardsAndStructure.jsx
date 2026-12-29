const BOARDS = [
  {
    name: "Cambridge International",
    label: "IGCSE English Language and Literature",
    text: "Cambridge offers First Language English (0500), Literature in English (0475) and English as a Second Language (0510).",
  },
  {
    name: "Pearson Edexcel",
    label: "International GCSE English",
    text: "English Language A offers two routes, either two written exams or one written exam combined with coursework.",
  },
  {
    name: "AQA",
    label: "GCSE English",
    text: "Your child practises answering AQA questions and checks each response against the relevant GCSE English marking criteria.",
  },
];

const SPECIAL_CARDS = [
  {
    title: "Cambridge AS & A Level English Language (9093)",
    label: "Language",
    intro: "Students examine how writers use language to reach a particular audience and achieve a purpose.",
    rows: [
      [
        "What to practise",
        "Compare two short passages and explain how the language changes with the intended reader.",
      ],
      [
        "How Ignite helps",
        "Your tutor shows you how to connect a writer's choices to their intended effect.",
      ],
    ],
  },
  {
    title: "Cambridge AS & A Level Literature in English (9695)",
    label: "Literature",
    intro: "Students explore how poets, novelists and playwrights shape a reader's understanding of characters and ideas.",
    rows: [
      [
        "What to practise",
        "Choose a short quotation and explain how it supports your reading of the text.",
      ],
      [
        "How Ignite helps",
        "Your English Literature tutor helps you develop an argument and select evidence that fits.",
      ],
    ],
  },
];

export default function BoardsAndStructure() {
  return (
    <section className="boardsStructure">
      <div className="container">
        <div className="bsHeader text-center">
          <div className="SubHeading testSubheading eyebrowTag">Exam boards and assessment</div>
          <h2 className="testTitle">
            Which <span className="highlight">English papers</span> will your child sit?
          </h2>
          <p className="bsSubheading">Cambridge International, Pearson Edexcel and AQA</p>
          <p className="bsIntro">
            Two students studying the same poem may face different questions. Give our English tutors in Dubai the
            course name and code from your child&rsquo;s school so they can choose the right practice material.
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
              <span className="bsTag">{s.label}</span>
              <h3>{s.title}</h3>
              <p className="bsStageIntro">{s.intro}</p>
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
          Explore the other subjects our <a href="/courses/igcse-tutors-in-dubai">IGCSE tutors in Dubai</a> cover
          alongside English.
        </p>
      </div>

      <style jsx>{`
        .boardsStructure { padding: 50px 0; }
        .bsHeader { max-width: 860px; margin: 0 auto 34px; }
        .bsSubheading { color: var(--blue-text); font-size: 1.05rem; font-weight: 700; margin: 10px 0 0; }
        .bsIntro { color: #4d5568; font-size: 1rem; line-height: 1.6; margin: 10px 0 0; }
        .bsBoards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
        .bsCard, .bsStage { border: 1px solid #8fc4ff; border-radius: 22px; padding: 26px; background: #fff; }
        .bsCard h3, .bsStage h3 { color: var(--blue-text); font-size: clamp(1.1rem, 1.25vw, 1.35rem); font-weight: 700; line-height: 1.25; margin: 0 0 10px; }
        .bsTag { display: inline-block; background: #e7f6ff; color: var(--blue-text); border-radius: 30px; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.04em; padding: 5px 12px; margin-bottom: 12px; }
        .bsCard p, .bsStageIntro { color: #4d5568; font-size: 1rem; line-height: 1.55; margin: 0 0 14px; }
        .bsCard p { margin: 0; }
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
