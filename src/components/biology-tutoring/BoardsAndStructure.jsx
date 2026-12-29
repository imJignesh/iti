const BOARDS = [
  {
    name: "Cambridge IGCSE Biology 0610",
    label: "Practical Test or Alternative to Practical",
    text: "The school selects Paper 5 or Paper 6. Both routes test how well students plan investigations, record observations and interpret results.",
  },
  {
    name: "Pearson Edexcel 4BI1",
    label: "Practical skills in written papers",
    text: "Both written papers can include questions on experiments. Students need to explain methods, interpret results and suggest improvements.",
  },
  {
    name: "GCSE Biology",
    label: "AQA, OCR and Edexcel",
    text: "Practical requirements vary by board. For courses with required practicals, students can revise what each step achieves and how it affects the results.",
  },
];

const SPECIAL_CARDS = [
  {
    title: "Planning an investigation",
    rows: [
      [
        "What students learn",
        "How to decide what to change, what to measure and what to keep the same.",
      ],
      [
        "What a question might ask",
        "How would you investigate the effect of a change in temperature on enzyme activity?",
      ],
      [
        "How Ignite helps",
        "Tutors help students explain their choice of variables and write a method that answers the question.",
      ],
    ],
  },
  {
    title: "Interpreting results",
    rows: [
      [
        "What students learn",
        "How to spot a trend, identify an unusual result and use figures to support a conclusion.",
      ],
      [
        "What a question might ask",
        "Which two results best support your conclusion, and what do they show?",
      ],
      [
        "How Ignite helps",
        "Students practise selecting figures from a table or graph and explaining what those figures mean.",
      ],
    ],
  },
];

export default function BoardsAndStructure() {
  return (
    <section className="boardsStructure">
      <div className="container">
        <div className="bsHeader text-center">
          <div className="SubHeading testSubheading eyebrowTag">Exam Boards and Practicals</div>
          <h2 className="testTitle">
            How Will Your Child&rsquo;s <span className="highlight">Biology Practicals</span> Be Assessed?
          </h2>
          <p className="bsSubheading">Cambridge IGCSE, Pearson Edexcel International GCSE and GCSE</p>
          <p className="bsIntro">
            Two students studying the same experiment may have to answer very different questions about it. Start with
            the course name and code on your child&rsquo;s school syllabus. Our Biology tutors in Dubai can then explain
            which practical skills your child will need for each paper.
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
          For a closer look at the two Cambridge options, read our{" "}
          <a href="/blog/cambridge-igcse-biology">guide to Cambridge IGCSE Biology</a>.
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
