const CORE_SUPPORT = [
  {
    name: "Internal Assessment (IA)",
    label: "Coursework Guidance",
    text: "We'll help you pick a topic, plan your research and understand what each subject's criteria are really asking for.",
  },
  {
    name: "Extended Essay (EE)",
    label: "4,000-Word Research",
    text: "Develop a focused research question, organise findings and structure an independent academic essay.",
  },
  {
    name: "Theory of Knowledge (TOK)",
    label: "Essay & Exhibition",
    text: "Explore knowledge questions, develop reasoned arguments and receive guidance with TOK essay and exhibition preparation.",
  },
];

const STAGES = [
  {
    title: "IB Middle Years Programme (MYP) — Laying the Groundwork for the Diploma",
    intro: "Our MYP tutors in Dubai help students build subject knowledge, think critically and learn on their own.",
    rows: [
      [
        "Academic Support",
        "Concept-based lessons, MYP assessment criteria and help with school coursework.",
      ],
      [
        "Assessment Preparation",
        "Personal Project guidance, eAssessment revision and regular check-ins on progress.",
      ],
    ],
  },
  {
    title: "IB Diploma Programme (IBDP) — Higher Level & Standard Level Support",
    intro: "Our IBDP tutors in Dubai help students handle the demands of their chosen subjects and get ready for Diploma exams.",
    rows: [
      [
        "Academic Support",
        "Subject-specific HL and SL lessons, plus guidance on the IA, Extended Essay and TOK.",
      ],
      [
        "Assessment Preparation",
        "Past paper practice, timed mock exams and feedback that targets the gaps.",
      ],
    ],
  },
];

export default function BoardsAndStructure() {
  return (
    <section className="boardsStructure">
      <div className="container">
        <div className="bsHeader text-center">
          <div className="SubHeading testSubheading eyebrowTag">BEYOND SUBJECT TUTORING</div>
          <h2 className="testTitle">
            Complete IB Support: <span className="highlight">Internal Assessment, Extended Essay &amp; TOK</span>
          </h2>
          <p className="bsIntro">
            Doing well in the IB takes more than revising for the final exams. Our tutors help students make sense of
            the assessment criteria, build their own research skills and handle the workload the curriculum throws at
            them.
          </p>
        </div>

        <div className="bsBoards">
          {CORE_SUPPORT.map((item) => (
            <article className="bsCard" key={item.name}>
              <h3>{item.name}</h3>
              <span className="bsTag">{item.label}</span>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="bsStages">
          {STAGES.map((s) => (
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
          All coursework guidance helps students complete their own independent work. Explore our{" "}
          <a href="/courses/myp-tutors-in-dubai">MYP tutors in Dubai</a> and{" "}
          <a href="/courses/ibdp-tutors-in-dubai">IBDP tutors in Dubai</a>.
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
        .bsCard p, .bsStageIntro { color: #4d5568; font-size: 1rem; line-height: 1.55; margin: 0 0 16px; }
        .bsCard p { margin-bottom: 0; }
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
