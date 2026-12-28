const SKILLS = [
  {
    name: "Guided conversation",
    label: "Talk more",
    text: "You practise speaking on the topics from your own exam list, so you have something to say when asked.",
  },
  {
    name: "Timed mock orals",
    label: "Rehearse",
    text: "Try the full test in its real format: IB Individual Oral, IGCSE speaking test, A Level oral or AP speaking tasks.",
  },
  {
    name: "Pronunciation work",
    label: "Sound clear",
    text: "Spend time on how Spanish words should sound, and say them aloud until they feel natural.",
  },
];

const MODES = [
  {
    title: "When you speak",
    rows: [
      [
        "What feels hard",
        "Finding the right words while someone is waiting for your answer.",
      ],
      [
        "What you practise",
        "Conversation on exam topics, spoken tasks and pronunciation.",
      ],
      [
        "Who guides you",
        "A native or highly skilled non-native tutor, matched to your exam, level and parent preference.",
      ],
    ],
  },
  {
    title: "When you listen",
    rows: [
      [
        "What feels hard",
        "Keeping up when the voice is fast, or the accent is new to you.",
      ],
      [
        "What you practise",
        "Past paper audio from your own exam board.",
      ],
      [
        "What you get used to",
        "The accents, the speed and the kinds of questions you will face.",
      ],
    ],
  },
];

export default function SpeakingAndListening() {
  return (
    <section className="boardsStructure">
      <div className="container">
        <div className="bsHeader text-center">
          <div className="SubHeading testSubheading eyebrowTag">Speaking and listening</div>
          <h2 className="testTitle">
            Nervous About the Oral? <span className="highlight">Here Is How We Get You Ready</span>
          </h2>
          <p className="bsIntro">
            For many students, talking and listening feel harder than anything on paper. So we give them both their own
            practice time, in small and clear steps.
          </p>
        </div>

        <div className="bsBoards">
          {SKILLS.map((item) => (
            <article className="bsCard" key={item.name}>
              <h3>{item.name}</h3>
              <span className="bsTag">{item.label}</span>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="bsStages">
          {MODES.map((m) => (
            <article className="bsStage" key={m.title}>
              <h3>{m.title}</h3>
              <dl>
                {m.rows.map(([k, v]) => (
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
          Want to try speaking with a tutor first? Book a{" "}
          <a href="/join-free-demo-class">free demo class</a>.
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
