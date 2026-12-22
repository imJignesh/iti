const GUIDES = [
  ["Maths", "Maths is one of the most requested subjects at Ignite, across IGCSE, A-Level and IB. See how our tutors support it.", "/maths-tutor-in-dubai"],
  ["IB MYP", "Support for students in Grades 6 to 10, with lessons that build a firm grasp of each concept.", "/courses/myp-tutors-in-dubai"],
  ["Sheikh Zayed Road", "Our second centre is near Emirates Towers Metro, for families who find it easier to reach.", "/tutors-in-sheikh-zayed-road-dubai"],
  ["Free demo class", "Try a lesson with one of our tutors before you decide. There is no commitment to continue.", "/join-free-demo-class"],
];

export default function GmbGuides() {
  return (
    <section className="block" aria-labelledby="jlt-guides-title">
      <div className="inner">
        <header className="intro">
          <h2 className="SubHeading">EXPLORE MORE</h2>
          <h3 id="jlt-guides-title" className="title">
            More to Explore Before You <span className="highlight">Book Your Tutor in JLT</span>
          </h3>
          <p>Looking for something specific? These pages cover other subjects, centres and ways to get started.</p>
        </header>
        <div className="grid">
          {GUIDES.map(([name, text, href]) => (
            <a className="card" href={href} key={href}>
              <strong>{name}</strong>
              <span>{text}</span>
              <em>{name === "Maths" ? "MATHS TUTOR IN DUBAI" : name === "IB MYP" ? "IB MYP TUTORS IN DUBAI" : name === "Sheikh Zayed Road" ? "TUTORS ON SHEIKH ZAYED ROAD" : "FREE DEMO CLASS"}</em>
            </a>
          ))}
        </div>
      </div>
      <style jsx>{`
        .block { padding: 60px 0; background: #f6f8fe; }
        .inner { width: 90vw; margin: 0 auto; }
        .intro { margin: 0 auto 32px; text-align: center; }
        .title { color: #201d6d; font-size: clamp(1.3rem, 2.2vw, 2rem); font-weight: 800; text-transform: uppercase; }
        .intro p { max-width: 760px; margin: 12px auto 0; color: #4f526a; font-size: 1rem; line-height: 1.65; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 18px; margin: 0; padding: 0; list-style: none; }
        .card { display: flex; flex-direction: column; gap: 8px; height: 100%; padding: 24px; background: #fff; border: 1px solid rgba(121, 190, 165, 0.52); border-radius: 18px; box-shadow: 0 12px 32px rgba(37, 35, 109, 0.08); }
        .card strong { color: #201d6d; font-size: 1.12rem; line-height: 1.35; }
        .card span { color: #4f526a; font-size: 0.96rem; line-height: 1.6; }
        a.card { text-decoration: none; transition: transform 180ms ease; }
        a.card:hover { transform: translateY(-4px); }
        a.card em { margin-top: auto; color: #078f7c; font-style: normal; font-weight: 800; }
        .note { margin: 26px 0 0; color: #4f526a; text-align: center; }
        .note a { color: #078f7c; font-weight: 700; text-decoration: underline; }
        @media (max-width: 575px) { .block { padding: 44px 0; } .card { padding: 18px; } }
      `}</style>
    </section>
  );
}
