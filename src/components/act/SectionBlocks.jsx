const SECTIONS = [
  { title: "ACT English", href: "/english-tutor-in-dubai" },
  { title: "ACT Math", href: "/maths-tutor-in-dubai" },
  { title: "ACT Reading", href: "/english-tutor-in-dubai" },
];

export default function SectionBlocks() {
  return (
    <div className="container">
      <div className="actSectionBlocks">
        {SECTIONS.map((item) => (
          <a key={item.title} href={item.href} className="actBlock">
            <span>{item.title}</span>
          </a>
        ))}
      </div>

      <style jsx>{`
        .actSectionBlocks {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          max-width: 1140px;
          margin: 0 auto;
        }
        .actBlock {
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 24px 20px;
          border: 1px solid #8fc4ff;
          border-radius: 18px;
          background: linear-gradient(105deg, rgba(230, 235, 252, 0.6), rgba(255, 255, 255, 0.96));
          color: var(--blue-text);
          font-weight: 700;
          font-size: clamp(1rem, 1.15vw, 1.2rem);
          text-decoration: none;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .actBlock:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(22, 22, 100, 0.08);
        }
        @media (max-width: 768px) {
          .actSectionBlocks {
            grid-template-columns: 1fr;
            gap: 12px;
          }
          .actBlock {
            padding: 16px;
          }
        }
      `}</style>
    </div>
  );
}
