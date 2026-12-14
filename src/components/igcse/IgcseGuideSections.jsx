// IGCSE page: subject help, exam boards, and online / in-person classes.

const SUBJECTS = [
  {
    name: "IGCSE Maths",
    href: "/maths-tutor-in-dubai",
    text: "We build algebra and number skills first, then practise multi-step questions so your child shows the working that earns method marks.",
  },
  {
    name: "IGCSE Physics",
    href: "/physics-tutor-in-dubai",
    text: "Lessons cover the concepts and the formulas together, with practice on choosing the right equation and reading graphs.",
  },
  {
    name: "IGCSE Chemistry",
    href: "/chemistry-tutor-in-dubai",
    text: "We work through bonding, moles and equations step by step, then practise writing answers in the wording mark schemes expect.",
  },
  {
    name: "IGCSE Biology",
    href: "/biology-tutor-in-dubai",
    text: "Your child practises recalling key terms, labelling diagrams and answering longer questions on experiments and data.",
  },
  {
    name: "IGCSE English",
    href: "/english-tutor-in-dubai",
    text: "IGCSE tutoring in English focuses on reading closely, planning answers and writing clearly within the exam time.",
  },
];

const BOARDS = [
  {
    name: "Cambridge IGCSE",
    label: "Cambridge International",
    text: "Grades run from A* to G, or 9 to 1 for some entries. Many subjects have Core and Extended tiers, and the tier decides which grades your child can reach.",
  },
  {
    name: "Pearson Edexcel International GCSE",
    label: "Edexcel",
    text: "Graded 9 to 1. Some subjects, such as Maths, have Foundation and Higher tiers. We practise with Edexcel past papers and mark schemes.",
  },
  {
    name: "OxfordAQA International GCSE",
    label: "OxfordAQA",
    text: "Graded 9 to 1. Maths has Core and Extension tiers. Question style differs from the other boards, so revision uses OxfordAQA material.",
  },
];

const MODES = [
  {
    title: "In-person classes",
    text: "Learn at our Sheikh Zayed Road or JLT centre, one-to-one or in a small group of 3 to 6 students. This suits students who focus better in a classroom.",
  },
  {
    title: "Online classes",
    text: "Lessons follow the same plan as our classroom lessons, and your child goes through past papers with the tutor on screen. This suits busy school timetables and long commutes.",
  },
];

function Header({ eyebrow, children, intro }) {
  return (
    <div className="igHeader text-center">
      <div className="SubHeading testSubheading eyebrowTag">{eyebrow}</div>
      <h2 className="testTitle">{children}</h2>
      {intro && <p className="igIntro">{intro}</p>}
      <style jsx>{`
        .igHeader { max-width: 860px; margin: 0 auto 34px; }
        .igIntro { color: #4d5568; font-size: 1rem; line-height: 1.6; margin: 10px 0 0; }
      `}</style>
    </div>
  );
}

function Cards({ items, columns }) {
  return (
    <div className={`igGrid cols${columns}`}>
      {items.map((item) => (
        <article className="igCard" key={item.name || item.title}>
          <h3>{item.href ? <a href={item.href}>{item.name} tutor</a> : item.name || item.title}</h3>
          {item.label && <span className="igTag">{item.label}</span>}
          <p>{item.text}</p>
        </article>
      ))}
      <style jsx>{`
        .igGrid { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; }
        .igCard { border: 1px solid #8fc4ff; border-radius: 22px; padding: 26px; background: #fff; }
        .cols3 .igCard { flex: 0 1 calc((100% - 48px) / 3); }
        .cols2 .igCard { flex: 0 1 calc((100% - 24px) / 2); }
        .igCard h3 { color: var(--blue-text); font-size: clamp(1.1rem, 1.25vw, 1.35rem); font-weight: 700; line-height: 1.25; margin: 0 0 10px; }
        .igCard h3 a { color: inherit; text-decoration: underline; }
        .igTag { display: inline-block; background: #e7f6ff; color: var(--blue-text); border-radius: 30px; font-size: 0.75rem; font-weight: 700; padding: 5px 12px; margin-bottom: 12px; }
        .igCard p { color: #4d5568; font-size: 1rem; line-height: 1.55; margin: 0; }
        @media (max-width: 991px) { .cols3 .igCard, .cols2 .igCard { flex-basis: 100%; } }
        @media (max-width: 575px) { .igCard { padding: 20px; } }
      `}</style>
    </div>
  );
}

function Section({ children }) {
  return (
    <section className="igSection">
      <div className="container">{children}</div>
      <style jsx>{`
        .igSection { padding: 50px 0; }
        @media (max-width: 575px) { .igSection { padding: 36px 0; } }
      `}</style>
    </section>
  );
}

export function SubjectHelp() {
  return (
    <Section>
      <Header eyebrow="SUBJECT SUPPORT">
        How We Help In Each <span className="highlight">IGCSE Subject</span>
      </Header>
      <Cards items={SUBJECTS} columns={3} />
    </Section>
  );
}

export function ExamBoards() {
  return (
    <Section>
      <Header
        eyebrow="EXAM BOARDS"
        intro="Each board sets its own papers and mark schemes, so your child is taught for the board on their school's syllabus."
      >
        IGCSE Exam Boards: <span className="highlight">Cambridge, Edexcel &amp; OxfordAQA</span>
      </Header>
      <Cards items={BOARDS} columns={3} />
    </Section>
  );
}

export function ClassModes() {
  return (
    <Section>
      <Header eyebrow="HOW YOU CAN LEARN">
        IGCSE Online And <span className="highlight">In-Person Classes</span>
      </Header>
      <Cards items={MODES} columns={2} />
    </Section>
  );
}
