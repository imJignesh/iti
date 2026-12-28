const REQUIRED_SECTIONS = [
  {
    name: "ACT English",
    label: "50 Questions | 35 Minutes | Score: 1–36",
    text: "Get comfortable with grammar, punctuation, sentence structure and the way good writing communicates clearly.",
  },
  {
    name: "ACT Math",
    label: "45 Questions | 50 Minutes | Score: 1–36",
    text: "Build the reasoning and problem-solving skills you need for algebra, geometry, trigonometry, probability and statistics.",
  },
  {
    name: "ACT Reading",
    label: "36 Questions | 40 Minutes | Score: 1–36",
    text: "Learn to interpret passages, identify key ideas, analyse arguments and answer comprehension questions accurately.",
  },
];

const OPTIONAL_SECTIONS = [
  {
    title: "ACT Science (Optional)",
    tag: "40 Questions | 40 Minutes | Score: 1–36",
    rows: [
      [
        "Skills Covered",
        "Data interpretation, scientific reasoning, graph analysis and evaluation of evidence.",
      ],
      [
        "Scoring & Requirements",
        "Science is scored separately and does not contribute to the composite score. Consider taking it based on your target universities' admission requirements.",
      ],
    ],
  },
  {
    title: "ACT Writing (Optional)",
    tag: "1 Essay | 40 Minutes | Score: 2–12",
    rows: [
      [
        "Skills Covered",
        "How well you organise an essay, build an argument, think critically and back up your ideas with relevant evidence.",
      ],
      [
        "Scoring & Requirements",
        "Writing is scored on its own, so it doesn't count towards your composite score. If your target universities require it or recommend it, it's worth taking.",
      ],
    ],
  },
];

export default function BoardsAndStructure() {
  return (
    <section className="boardsStructure">
      <div className="container">
        <div className="bsHeader text-center">
          <div className="SubHeading testSubheading eyebrowTag">UNDERSTANDING THE EXAM</div>
          <h2 className="testTitle">
            Prepare for the <span className="highlight">Enhanced ACT</span> with the Right Guidance
          </h2>
          <p className="bsIntro">
            Our ACT tutoring covers the three required sections of the Enhanced ACT. If your student needs Science or
            Writing, we add that prep too, depending on their needs and what their universities ask for.
          </p>
        </div>

        <div className="bsBoards">
          {REQUIRED_SECTIONS.map((item) => (
            <article className="bsCard" key={item.name}>
              <h3>{item.name}</h3>
              <span className="bsTag">{item.label}</span>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="bsStages">
          {OPTIONAL_SECTIONS.map((s) => (
            <article className="bsStage" key={s.title}>
              <h3>{s.title}</h3>
              <span className="bsTag">{s.tag}</span>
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
          The ACT composite score runs from 1 to 36. It&apos;s the average of your English, Math and Reading scores,
          rounded to the nearest whole number. The ACT Superscore averages the best scores you&apos;ve achieved in each
          of these three sections across multiple attempts. If you&apos;d like extra help with a specific subject, take
          a look at our <a href="/english-tutor-in-dubai">English tutors in Dubai</a> or work with a{" "}
          <a href="/maths-tutor-in-dubai">maths tutor in Dubai</a>.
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
        .bsLinks { color: #4d5568; font-size: 1rem; text-align: center; max-width: 900px; margin: 26px auto 0; line-height: 1.6; }
        .bsLinks a { color: var(--blue-text); font-weight: 600; text-decoration: underline; }
        @media (max-width: 991px) { .bsBoards { grid-template-columns: 1fr; } .bsStages { grid-template-columns: 1fr; } }
        @media (max-width: 575px) { .boardsStructure { padding: 36px 0; } .bsCard, .bsStage { padding: 20px; } .bsIntro, .bsLinks { font-size: 14px; } }
      `}</style>
    </section>
  );
}
