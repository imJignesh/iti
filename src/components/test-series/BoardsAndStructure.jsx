const BOARDS = [
  {
    name: "Cambridge International",
    label: "IGCSE & AS/A-Level",
    text: "Practise with papers written for your Cambridge IGCSE or International AS & A-Level syllabus, so exam day holds no surprises.",
    focus: [
      "Questions that stick to your syllabus",
      "Using what you know the way the exam asks you to",
      "Getting used to how mark schemes work",
    ],
  },
  {
    name: "Pearson Edexcel",
    label: "International GCSE & A-Level",
    text: "Prepare for your Pearson Edexcel International GCSE or A-Level exams with papers that feel just like the real ones.",
    focus: [
      "Questions in the same style the exam uses",
      "Learning how to lay out a strong answer",
      "Finishing each paper on time",
    ],
  },
  {
    name: "OxfordAQA",
    label: "International GCSE & AS/A-Level",
    text: "See what OxfordAQA examiners want from you by working through curriculum-based questions, with detailed marking that shows exactly where you stand.",
    focus: [
      "Practice that stays close to the curriculum",
      "Learning to tackle analytical questions",
      "Understanding how your work gets marked",
    ],
  },
];

const SPECIAL_CARDS = [
  {
    title: "International Baccalaureate (IBDP)",
    intro:
      "Practise for your IB Diploma exams with timed assessments that reflect your subject requirements and how the papers are marked.",
    rows: [
      [
        "Assessment Focus",
        "Exam practice for each of your subjects, applying your knowledge and analysing questions, and seeing your performance and predicted grade estimates.",
      ],
    ],
  },
  {
    title: "Subject-Specific Assessments",
    intro:
      "Pick only the subjects that need extra attention, instead of enrolling for everything in your curriculum.",
    rows: [
      [
        "Assessment Focus",
        "Topic-based knowledge assessment, identification of learning gaps, and targeted examination preparation.",
      ],
    ],
  },
];

export default function BoardsAndStructure() {
  return (
    <section className="boardsStructure">
      <div className="container">
        <div className="bsHeader text-center">
          <div className="SubHeading testSubheading eyebrowTag">CURRICULUM-SPECIFIC ASSESSMENTS</div>
          <h2 className="testTitle">
            Mock Exams Aligned With <span className="highlight">International Examination Boards</span>
          </h2>
          <p className="bsIntro">
            Different examination boards have different paper formats, question styles and marking requirements. Our mock
            exams in Dubai are designed around the relevant curriculum so students can practise questions that reflect
            their actual examination requirements.
          </p>
        </div>

        <div className="bsBoards">
          {BOARDS.map((b) => (
            <article className="bsCard" key={b.name}>
              <h3>{b.name}</h3>
              <span className="bsTag">{b.label}</span>
              <p>{b.text}</p>
              <div className="bsFocusLabel">Assessment Focus:</div>
              <ul className="bsFocusList">
                {b.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="bsStages">
          {SPECIAL_CARDS.map((s) => (
            <article className="bsStage" key={s.title}>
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
          Students preparing for US university admission tests can also explore our{" "}
          <a href="/act-tutors-in-dubai">ACT tutors in Dubai</a> for separate test preparation support.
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
        .bsCard p, .bsStageIntro { color: #4d5568; font-size: 1rem; line-height: 1.55; margin: 0 0 14px; }
        .bsFocusLabel { color: #078f7c; font-size: 0.8rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 8px; }
        .bsFocusList { margin: 0; padding-left: 18px; color: #4d5568; font-size: 0.95rem; line-height: 1.55; }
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
