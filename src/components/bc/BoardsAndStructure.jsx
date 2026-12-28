const BOARDS = [
  {
    name: "Cambridge International (CAIE)",
    label: "IGCSE & International AS/A-Level",
    text: "Syllabus-specific guidance, past paper practice and help with what Cambridge assessments expect.",
  },
  {
    name: "Pearson Edexcel",
    label: "International GCSE & A-Level",
    text: "Focused prep for Edexcel exams, from syllabus content and question structures to how the marking works.",
  },
  {
    name: "OxfordAQA",
    label: "International GCSE & AS/A-Level",
    text: "Support aligned with the international qualifications developed by Oxford University Press and AQA.",
  },
];

const STAGES = [
  {
    title: "GCSE & IGCSE – Years 10–11",
    rows: [
      [
        "KEY STAGE 4",
        "What it covers: Core and optional subjects that establish the academic foundation for sixth-form study.",
      ],
      [
        "How it is assessed",
        "Assessment formats vary by subject and board. Qualifications may use grades 9–1 or A*–G.",
      ],
      [
        "How Ignite helps",
        "Subject tutoring, syllabus revision, past papers and targeted examination preparation.",
      ],
    ],
  },
  {
    title: "AS & A-Level – Years 12–13",
    rows: [
      [
        "SIXTH FORM",
        "What it covers: Advanced study in selected subjects relevant to students' higher education plans.",
      ],
      [
        "How it is assessed",
        "Assessment structures vary by exam board, with full A-Level qualifications generally graded A*–E.",
      ],
      [
        "How Ignite helps",
        "Advanced concept teaching, structured revision and examination preparation.",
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
            British Curriculum Exam Boards <span className="highlight">We Cover in Dubai</span>
          </h2>
          <p className="bsIntro">
            Every exam board has its own specification, assessment format and marking criteria. So our tutors shape each
            lesson around the qualification and exam board your child follows.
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
          Explore our{" "}
          <a href="/courses/igcse-tutors-in-dubai">IGCSE</a> and{" "}
          <a href="/courses/a-level-tutors-in-dubai">A Level tutors in Dubai</a> for dedicated support at each
          qualification stage.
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
