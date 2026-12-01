// The two Dubai centres, shared by the course pages. Edit addresses and phone here.

const CENTRES = [
  {
    name: "Sheikh Zayed Road centre",
    href: "/tutors-in-sheikh-zayed-road-dubai",
    link: "Tuition centre on Sheikh Zayed Road",
    address: "1503, Al Moosa Tower 1, Sheikh Zayed Road, near Emirates Towers Metro (Sea Side), Dubai",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=Ignite+Training+Institute%2C+Al+Moosa+Tower+1%2C+Sheikh+Zayed+Road%2C+Dubai&destination_place_id=ChIJs57i-LhDXz4R3ADMkpobs0Q",
  },
  {
    name: "JLT centre",
    href: "/tutors-in-jlt-dubai",
    link: "Tutors in JLT",
    address: "Tiffany Tower, Level 11, Cluster W, Jumeirah Lake Towers, Dubai",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=Ignite+Training+Institute+-+Tutors+In+JLT+Dubai%2C+Tiffany+Tower%2C+Cluster+W%2C+Dubai&destination_place_id=ChIJyXrTXsptXz4Rd6QlegZ6lkk",
  },
];

export default function CourseCentres({ title, intro }) {
  return (
    <section className="courseCentres">
      <h2>{title}</h2>
      <p className="intro">
        {intro} Call <a href="tel:+971588589958">+971 58 858 9958</a>.
      </p>
      <div className="cards">
        {CENTRES.map((c) => (
          <div className="card" key={c.name}>
            <h3>{c.name}</h3>
            <p>{c.address}</p>
            <a href={c.directions} target="_blank" rel="noopener noreferrer">Get directions</a>
            <a href={c.href}>{c.link}</a>
          </div>
        ))}
      </div>

      <style jsx global>{`
        .courseCentres { width: 90vw; margin: 0 auto; padding: 50px 0; }
        .courseCentres h2 { color: var(--blue-color); text-align: center; text-transform: uppercase; font-size: 2rem; font-weight: 700; margin-bottom: 12px; }
        .courseCentres .intro { color: var(--blue-color); text-align: center; max-width: 760px; margin: 0 auto 30px; font-size: 16px; line-height: 1.6; }
        .courseCentres .cards { display: flex; flex-wrap: wrap; justify-content: center; gap: 20px; }
        .courseCentres .card { flex: 1 1 300px; max-width: 440px; border: 1px solid rgba(0, 164, 145, 0.4); border-radius: 20px; padding: 24px; background: linear-gradient(120deg, rgba(231, 246, 255, 0.7), #fff); color: var(--blue-color); font-size: 15px; line-height: 1.6; }
        .courseCentres h3 { color: var(--blue-color); font-size: 1.15rem; font-weight: 700; margin-bottom: 10px; }
        .courseCentres .card a { color: var(--blue-color); text-decoration: underline; font-weight: 600; display: block; }
        @media (max-width: 575px) {
          .courseCentres { padding: 36px 0; }
          .courseCentres h2 { font-size: 1.4rem; }
          .courseCentres .intro, .courseCentres .card { font-size: 14px; }
        }
      `}</style>
    </section>
  );
}
