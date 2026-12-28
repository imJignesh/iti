const BOARDS = [
  {
    name: "College Board (AP Program)",
    label: "AP Courses & Exams",
    text: "The College Board writes each AP course, sets the exams and scores them on a scale of 1 to 5. Every subject has its own course framework, so tutoring follows it unit by unit.",
  },
  {
    name: "Bluebook (Digital Exams)",
    label: "Fully digital and hybrid digital",
    text: "Most AP exams run in the Bluebook app. Fully digital exams are answered on screen. Hybrid exams use Bluebook for multiple-choice questions and a paper booklet for handwritten free-response answers. We practise in the format your subject uses.",
  },
  {
    name: "Exam Dates (May)",
    label: "May 3–7 and May 10–14, 2027",
    text: "AP exams run over the first two full weeks of May, with late testing on May 17 to 21. Start times have changed in some locations for 2027, so confirm yours with your school's AP coordinator.",
  },
];

const STAGES = [
  {
    title: "AP Course (Year-Long, August to May)",
    rows: [
      [
        "WHAT IT COVERS",
        "A college-level course taught across the school year, split into units. The units depend on the subject.",
      ],
      [
        "HOW IT IS ASSESSED",
        "Your school grade comes from coursework. Your AP score comes from the May exam, plus performance tasks in a few subjects, such as AP Computer Science Principles.",
      ],
      [
        "HOW IGNITE HELPS",
        "The AP full-syllabus group programme from August to May or one-on-one tutoring, plus Pre-AP foundation sessions for a stronger start.",
      ],
    ],
  },
  {
    title: "AP Exam (May)",
    rows: [
      [
        "WHAT IT COVERS",
        "Most exams have a multiple-choice section and a free-response section. The mix depends on the subject.",
      ],
      [
        "HOW IT IS ASSESSED",
        "Both sections are combined into one score from 1 to 5. Scores are released in July. Colleges set their own credit policies.",
      ],
      [
        "HOW IGNITE HELPS",
        "Mock exams, timed free-response practice and a January to April intensive programme for students who join later.",
      ],
    ],
  },
];

export default function BoardsAndStructure() {
  return (
    <section className="boardsStructure">
      <div className="container">
        <div className="bsHeader text-center">
          <div className="SubHeading testSubheading eyebrowTag">EXAM BOARD &amp; STRUCTURE</div>
          <h2 className="testTitle">
            AP Exams We Tutor in Dubai: <span className="highlight">Set and Scored by the College Board</span>
          </h2>
          <p className="bsIntro">
            AP has one exam board, the College Board, so every AP subject follows the same rules for scoring and exam
            dates. Your tutor teaches your exact subject from its official course and exam description. Not sure which
            AP courses your school offers? Our team can go through it with you at the demo.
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
          Comparing pathways? Read our{" "}
          <a href="/blog/ib-vs-ap-comparison">IB vs AP comparison</a>. Wondering about credit? See{" "}
          <a href="/blog/do-ap-classes-count-as-college-credit">whether AP classes count as college credit</a>.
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
