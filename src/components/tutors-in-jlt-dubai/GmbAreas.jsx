const AREAS = [
  ["Jumeirah Lake Towers", "Students who live or study in JLT can reach our Tiffany Tower centre in Cluster W without a long journey, so after-school lessons are easy to fit in."],
  ["Dubai Marina and JBR", "Families in the Marina and JBR are a short drive or metro ride from the centre, with DMCC Metro close by."],
  ["Schools near JLT", "We are open until 9 pm, so students can come straight from school or after their activities. We teach each student's own school syllabus and exam board, whichever school they attend."],
  ["Online or in-person", "If travelling is difficult, students can take lessons online with the same tutors, or mix online and in-person sessions through the term. One-to-one and small-group options are available either way."],
];

export default function GmbAreas() {
  return (
    <section className="block" aria-labelledby="jlt-areas-title">
      <div className="inner">
        <header className="intro">
          <h2 className="SubHeading">AREAS WE SERVE</h2>
          <h3 id="jlt-areas-title" className="title">
            Tutors in JLT Dubai for Families Across <span className="highlight">Jumeirah Lake Towers and Nearby</span>
          </h3>
          <p>Our Jumeirah Lake Towers tutors teach from a centre close to DMCC Metro, Dubai Marina and the international schools in the area. Here is how students from different neighbourhoods usually reach us.</p>
        </header>
        <ul className="grid">
          {AREAS.map(([name, text]) => (
            <li key={name}>
              <div className="card">
                <strong>{name}</strong>
                <span>{text}</span>
              </div>
            </li>
          ))}
        </ul>
        <p className="note">
          Based closer to the city centre? Visit our <a href="/tutors-in-sheikh-zayed-road-dubai">Sheikh Zayed Road centre</a>.
        </p>
      </div>
      <style jsx>{`
        .block { padding: 60px 0; background: #fff; }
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
