const BOARDS = [
  {
    name: "Cambridge International",
    label: "IGCSE Chemistry 0620",
    text: "Both Core and Extended students take a practical test or written alternative.",
  },
  {
    name: "Pearson Edexcel",
    label: "International A Level Chemistry",
    text: "Units 3 and 6 test practical skills through written questions about experiments.",
  },
  {
    name: "AQA and OCR",
    label: "GCSE Chemistry",
    text: "Tutors use each board's mark schemes to explain how examiners award marks.",
  },
];

const SPECIAL_CARDS = [
  {
    title: "Cambridge IGCSE Practical Skills",
    rows: [
      [
        "What it covers",
        "Students take readings, interpret results and identify possible sources of experimental error.",
      ],
      [
        "How it is assessed",
        "Students take either Paper 5 (practical test) or Paper 6 (written alternative).",
      ],
      [
        "How Ignite helps",
        "Tutors choose practice questions that match the paper your child will sit.",
      ],
    ],
  },
  {
    title: "IB Chemistry Scientific Investigation",
    rows: [
      [
        "What it covers",
        "Students choose a research question, plan a method and analyse their data.",
      ],
      [
        "How it is assessed",
        "The investigation is worth 20% of the final grade at both levels.",
      ],
      [
        "How Ignite helps",
        "Tutors help students evaluate their methods and explain what their results show.",
      ],
    ],
  },
];

export default function BoardsAndStructure() {
  return (
    <section className="boardsStructure">
      <div className="container">
        <div className="bsHeader text-center">
          <div className="SubHeading testSubheading eyebrowTag">Exam Boards and Assessment</div>
          <h2 className="testTitle">
            How Will Your Child&rsquo;s <span className="highlight">Chemistry Work</span> Be Marked?
          </h2>
          <p className="bsSubheading">Cambridge International, Pearson Edexcel, AQA and OCR</p>
          <p className="bsIntro">
            Two students can study titration and still face different exam tasks. One might take readings in a
            laboratory while another interprets results on paper. The course name and code tell our tutors which
            questions to practise with your child.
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
          For a closer look at the papers, read our{" "}
          <a href="/blog/cambridge-igcse-chemistry">Cambridge IGCSE Chemistry guide</a> or our{" "}
          <a href="/blog/edexcel-a-level-chemistry">Edexcel A-Level Chemistry guide</a>.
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
