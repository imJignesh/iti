// IBDP-only sections: subject support, IA/EE/TOK help, and exam timeline.

const SUBJECTS = [
  {
    name: "IB Maths AA and AI",
    href: "/maths-tutor-in-dubai",
    link: "IB maths tutors",
    text: "Analysis and Approaches (AA) leans towards algebra, proof and calculus. Applications and Interpretation (AI) leans towards modelling, statistics and using technology.",
    hl: "adds more depth and a third exam paper built on longer problem solving.",
  },
  {
    name: "IB Physics",
    href: "/physics-tutor-in-dubai",
    link: "IB physics tutors",
    text: "We work on simplifying key concepts, calculations, data questions and the scientific investigation for your IA.",
    hl: "students cover extra material in each of the five syllabus themes and have longer exams for Papers 1 and 2.",
  },
  {
    name: "IB Chemistry",
    href: "/chemistry-tutor-in-dubai",
    link: "IB chemistry tutors",
    text: "Lessons connect structure and reactivity, with practice on calculations, data and scientific investigation.",
    hl: "goes further into bonding, energetics, kinetics and organic chemistry.",
  },
  {
    name: "IB Economics",
    href: "/economics-tutor-in-dubai",
    link: "IB economics tutors",
    text: "We practise diagrams, real-world examples, evaluation and the three commentaries for your IA portfolio.",
    hl: "adds extra theory and a policy paper with quantitative questions.",
  },
  {
    name: "IB Business Management",
    href: "/business-studies-tutor-in-dubai",
    link: "IB business tutors",
    text: "We focus on case studies, business tools, command terms and your IA research project.",
    hl: "covers additional topics and expects deeper evaluation.",
  },
];

const CORE = [
  {
    name: "Internal Assessment (IA)",
    help: "Choosing a workable topic, planning the method and understanding the marking criteria.",
  },
  {
    name: "Extended Essay (EE)",
    help: "Shaping a research question, planning research and preparing for meetings with your school supervisor.",
  },
  {
    name: "Theory of Knowledge (TOK)",
    help: "Understanding knowledge questions and building clear arguments for the essay and exhibition.",
  },
];

const TIMELINE = [
  ["Year 1 (DP1), first term", "September to December", "January to April", "Settle into HL and SL subjects and build a weekly routine to prepare for summative exams."],
  ["Year 1 (DP1), later terms", "January to June", "May to December", "Start IA ideas and the Extended Essay question. Revise material for end-of-year formative exams."],
  ["Year 2 (DP2), first term", "September to December", "January to April", "Finish coursework drafts and begin past papers."],
  ["Final run-up", "January to April", "May to October", "Timed mock papers and revision of weak topics."],
  ["Exam session", "May (results in July)", "November (results in December)", "Exam technique and a calm plan for each paper."],
];

function Styles() {
  return (
    <style jsx global>{`
      .ibdpGuide { width: 90vw; margin: 0 auto; padding: 50px 0; }
      .ibdpGuide h2 { color: var(--blue-color); text-align: center; text-transform: uppercase; font-size: 2rem; font-weight: 700; margin-bottom: 12px; }
      .ibdpGuide .intro { color: var(--blue-color); text-align: center; max-width: 760px; margin: 0 auto 30px; font-size: 16px; line-height: 1.6; }
      .ibdpGuide .cards { display: flex; flex-wrap: wrap; justify-content: center; gap: 20px; }
      .ibdpGuide .card { flex: 1 1 300px; max-width: 440px; border: 1px solid rgba(0, 164, 145, 0.4); border-radius: 20px; padding: 24px; background: linear-gradient(120deg, rgba(231, 246, 255, 0.7), #fff); color: var(--blue-color); font-size: 15px; line-height: 1.6; }
      .ibdpGuide h3 { color: var(--blue-color); font-size: 1.15rem; font-weight: 700; margin-bottom: 10px; }
      .ibdpGuide .card a { color: var(--blue-color); text-decoration: underline; font-weight: 600; display: inline-block; margin-right: 18px; }
      .ibdpGuide .note { text-align: center; color: var(--blue-color); font-size: 14px; margin: 22px auto 0; max-width: 760px; }
      .ibdpGuide .tableWrap { overflow-x: auto; max-width: 1100px; margin: 0 auto; }
      .ibdpGuide table { width: 100%; min-width: 640px; border-collapse: collapse; color: var(--blue-color); font-size: 15px; }
      .ibdpGuide th, .ibdpGuide td { border: 1px solid rgba(22, 22, 100, 0.18); padding: 12px 14px; text-align: left; vertical-align: top; }
      .ibdpGuide thead th { background: var(--blue-color); color: #fff; }
      .ibdpGuide tbody th { font-weight: 700; }
      @media (max-width: 575px) {
        .ibdpGuide { padding: 36px 0; }
        .ibdpGuide h2 { font-size: 1.4rem; }
        .ibdpGuide .intro, .ibdpGuide .card, .ibdpGuide table { font-size: 14px; }
      }
    `}</style>
  );
}

export function IbdpSubjectGuide() {
  return (
    <section className="ibdpGuide">
      <Styles />
      <h2>HL and SL Support by Subject</h2>
      <p className="intro">Each IB subject asks for different skills. Here is what we focus on in the subjects students ask about most.</p>
      <div className="cards">
        {SUBJECTS.map((s) => (
          <div className="card" key={s.name}>
            <h3>{s.name}</h3>
            <p>{s.text}</p>
            <p><strong>HL</strong> {s.hl}</p>
            <a href={s.href}>{s.link}</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export function IbdpCoreAndTimeline() {
  return (
    <>
      <section className="ibdpGuide">
        <Styles />
        <h2>IA, Extended Essay and TOK Help</h2>
        <p className="intro">We guide you through the core and coursework. Your work stays your own.</p>
        <div className="cards">
          {CORE.map((c) => (
            <div className="card" key={c.name}>
              <h3>{c.name}</h3>
              <p>{c.help}</p>
            </div>
          ))}
        </div>
        <p className="note">Our tutors give feedback and explain the criteria. They never write any part of your IA, Extended Essay or TOK work.</p>
      </section>

      <section className="ibdpGuide">
        <h2>IB Diploma Exam Timeline</h2>
        <p className="intro">A general plan for the May and November sessions. Your school sets its own summative and formative exams, coursework and mock dates.</p>
        <div className="tableWrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Stage</th>
                <th scope="col">May session</th>
                <th scope="col">November session</th>
                <th scope="col">What to work on</th>
              </tr>
            </thead>
            <tbody>
              {TIMELINE.map(([stage, may, nov, focus]) => (
                <tr key={stage}>
                  <th scope="row">{stage}</th>
                  <td>{may}</td>
                  <td>{nov}</td>
                  <td>{focus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
