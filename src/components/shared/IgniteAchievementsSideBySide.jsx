"use client"

import { useEffect, useState } from "react";

export default function IgniteAchievementsSideBySide({ config }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(window.innerWidth <= 1100);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  const {
    title,
    subtitle,
    description,
    stats,
    buttonText = "GET FREE DEMO",
    buttonLink = "/join-free-demo-class",
    backgroundImage = "/assets/Rectangle125.webp",
    altText = "achievements",
  } = config;

  return (
    <div className="mobileign fade-in-section" data-scroll
      data-scroll-class="is-inview"
      data-scroll-repeat
      style={{ "--reveal-delay": "0.1s" }}>
      <div className="container fade-in-section"
        data-scroll
        data-scroll-class="is-inview"
        data-scroll-repeat
        style={{ maxWidth: '90vw', "--reveal-delay": "0.15s" }}>

        {/* Mobile Header Section */}
        <div className="d-md-none text-center mb-4 fade-in-section"
          data-scroll
          data-scroll-class="is-inview"
          data-scroll-repeat
          style={{ "--reveal-delay": "0.2s" }}>
          <div className="SubHeading testSubheading eyebrowTag">OUR ACHIEVEMENTS</div>

          <h2
            data-scroll
            data-scroll-class="is-inview"
            data-scroll-repeat="true"
            className="fade-in-section testTitle text-uppercase"
            style={{ "--reveal-delay": "0.2s" }}
          >
            {title.split('<highlight>').map((part, i) => {
              if (i === 0) return part;
              const [highlighted, rest] = part.split('</highlight>');
              return (
                <span key={i}>
                  <span className="highlight">{highlighted}</span>
                  {rest}
                </span>
              );
            })}
          </h2>

          <p className="mx-auto fade-in-section"
            data-scroll
            data-scroll-class="is-inview"
            data-scroll-repeat
            style={{
              background: "#233467",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              "--reveal-delay": "0.2s",
              fontSize: "0.9rem",
              lineHeight: isMobile ? "1.3" : "1.2",
            }}>
            {description}
          </p>
        </div>

        {/* Desktop Layout */}
        <div className="d-none d-md-block fade-in-section"
          data-scroll
          data-scroll-class="is-inview"
          data-scroll-repeat
          style={{ "--reveal-delay": "0.2s" }}>

          <div className="desktop-stats-container">
            {/* Left Side Content */}
            <div className="left-content">
              <div className="mb-4">
                <div className="mb-3">
                  <div className="SubHeading testSubheading eyebrowTag">OUR ACHIEVEMENTS</div>
                </div>

                <h2
                  data-scroll
                  data-scroll-class="is-inview"
                  data-scroll-repeat="true"
                  className="fade-in-section testTitle text-uppercase margin-0"
                  style={{ "--reveal-delay": "0.2s" }}
                >
                  {title.split('<highlight>').map((part, i) => {
                    if (i === 0) return part;
                    const [highlighted, rest] = part.split('</highlight>');
                    return (
                      <span key={i}>
                        <span className="highlight">{highlighted}</span>
                        {rest}
                      </span>
                    );
                  })}
                </h2>

                <p className="lh-sm mb-4 fade-in-section w-80"
                  data-scroll
                  data-scroll-class="is-inview"
                  data-scroll-repeat
                  style={{
                    background: "#233467",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    "--reveal-delay": "0.2s",
                    fontSize: "1.2rem",
                    marginTop: "16px",
                  }}>
                  {subtitle}
                </p>
              </div>

              {/* CTA Button */}
              <div className="mb-4">
                <a href={buttonLink}>
                  <button
                    className="btn cust-text fw-bold d-flex align-items-center rounded-pill fade-in-section"
                    data-scroll
                    data-scroll-class="is-inview"
                    data-scroll-repeat
                    style={{
                      background: "linear-gradient(90deg,#161664, #3F88BA)",
                      color: 'white',
                      padding: '12px 14px 12px 20px',
                      border: 'none',
                      transition: 'opacity 0.3s ease',
                      letterSpacing: "3px",
                      fontSize: "clamp(0.9rem, 1.1vw, 1.1rem)"
                    }}
                    onMouseEnter={(e) => e.target.style.opacity = "0.9"}
                    onMouseLeave={(e) => e.target.style.opacity = "1"}
                  >
                    {buttonText}
                    <div
                      className="custom-height rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: "2.5rem",
                        height: "2.5rem",
                        background: "linear-gradient(90deg, #E7F6FF, #A3CAF5)",
                        "--reveal-delay": "0.2s",
                        marginLeft: "2.1rem"
                      }}
                    >
                      <img src="/assets/arrowright.webp" alt={altText} width={16} height={16} />
                    </div>
                  </button>
                </a>
              </div>
            </div>

            {/* Right Side - Stats Grid */}
            <div className="stats-grid-desktop">
              {/* Top Row */}
              <div className="stats-row">
                {stats.slice(0, 2).map((stat, i) => (
                  <div key={i} className="stat-card-desktop">
                    <div className={`stat-number ${stat.color}`}>{stat.number}</div>
                    <div className="stat-divider"></div>
                    <div className="stat-content">
                      <p className={`stat-title ${stat.color}`}>{stat.title}</p>
                      <p className="stat-description">{stat.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Row */}
              <div className="stats-row">
                {stats.slice(2, 4).map((stat, i) => (
                  <div key={i} className="stat-card-desktop">
                    <div className={`stat-number ${stat.color}`}>{stat.number}</div>
                    <div className="stat-divider"></div>
                    <div className="stat-content">
                      <p className={`stat-title ${stat.color}`}>{stat.title}</p>
                      <p className="stat-description">{stat.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout - Vertical */}
        <div className="d-md-none fade-in-section"
          data-scroll
          data-scroll-class="is-inview"
          data-scroll-repeat
          style={{ "--reveal-delay": "0.2s" }}>

          {/* Mobile CTA Button */}
          <div className="text-center mb-4">
            <a href={buttonLink}>
              <button
                className="btn cust-text fw-bold d-flex align-items-center mx-auto rounded-pill"
                style={{
                  background: "linear-gradient(90deg,#161664, #3F88BA)",
                  color: 'white',
                  padding: '12px 14px 12px 20px',
                  border: 'none',
                  transition: 'opacity 0.3s ease',
                  letterSpacing: "3px",
                  fontSize: "clamp(0.9rem, 1.1vw, 1.1rem)"
                }}
                onMouseEnter={(e) => e.target.style.opacity = "0.9"}
                onMouseLeave={(e) => e.target.style.opacity = "1"}
              >
                {buttonText}
                <div
                  className="custom-height rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "2.5rem",
                    height: "2.5rem",
                    background: "linear-gradient(90deg, #E7F6FF, #A3CAF5)",
                    marginLeft: "2.1rem"
                  }}
                >
                  <img src="/assets/arrowright.webp" alt={altText} width={16} height={16} />
                </div>
              </button>
            </a>
          </div>

          {/* Mobile Stats - 2x2 Grid */}
          <div className="stats-grid-mobile">
            {/* Row 1 */}
            <div className="row g-3 mb-3">
              {stats.slice(0, 2).map((stat, i) => (
                <div key={i} className="col-6">
                  <div className="stat-card-mobile">
                    <div className={`stat-number ${stat.color}`}>{stat.number}</div>
                    <p className={`stat-title-mobile ${stat.color}`}>{stat.description || stat.title}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Row 2 */}
            <div className="row g-3">
              {stats.slice(2, 4).map((stat, i) => (
                <div key={i} className="col-6">
                  <div className="stat-card-mobile">
                    <div className={`stat-number ${stat.color}`}>{stat.number}</div>
                    <p className={`stat-title-mobile ${stat.color}`}>{stat.description || stat.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .fade-in-section {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.5s ease-out, transform 0.5s ease-out;
        }
        .fade-in-section.is-inview {
          opacity: 1;
          transform: translateY(0);
        }
        .margin-0 {
          margin: 0;
        }
        .testTitle,.w-80{
          max-width: 80%;
        }
        .teal-text {
          background: linear-gradient(90deg, #00A491, #003E37);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .blue-text {
          background: linear-gradient(90deg, #161664, #3F88BA);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .desktop-stats-container {
          display: flex;
          align-items: flex-start;
          gap: 3rem;
          min-height: 400px;
        }

        .left-content {
          flex: 0 0 45%;
          margin-top: 3.4rem;
        }

        .stats-grid-desktop {
          flex: 1;
          background: url("${backgroundImage}") no-repeat center/cover;
          border-radius: 20px;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          justify-content: center;
        }


        .stats-row {
          display: flex;
          gap: 2rem;
        }

        .stat-card-desktop {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .stat-number {
          font-size: 3.3rem;
          font-weight: 700;
          line-height: 1;
          margin-bottom: 0.5rem;
        }

        .stat-divider {
          width: 250px;
          height: 2px;
          background: linear-gradient(
            to right,
            rgba(0, 164, 145, 0.2),
            rgba(0, 62, 55, 0.2)
          );
          border-radius: 2px;
        }

        .stat-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .stat-title {
          font-size: 1.5rem;
          font-weight: 700;
          line-height: 1.2;
          margin: 0;
          text-transform: capitalize;
        }

        .stat-description {
          font-size: 1.3rem;
          line-height: 1.3;
          margin: 0;
          color: #666;
        }

        .stats-grid-mobile {
          background: url("${backgroundImage}") no-repeat center/cover;
          border-radius: 20px;
          padding: 2rem;
        }

        .stat-card-mobile {
          text-align: center;
          padding: 1.5rem 1rem;
        }

        .stat-card-mobile .stat-number {
          font-size: 2.5rem;
          font-weight: 700;
          line-height: 1;
          margin-bottom: 1rem;
        }

        .stat-title-mobile {
          font-size: 0.8rem;
          font-weight: 700;
          line-height: 1.2;
          margin: 0;
          text-transform: capitalize;
        }

        @media (min-width: 1900) {
          .left-content {
            flex: 0 0 45%;
            margin-top: 3.5rem !important;
          }
        }

        @media (max-width: 575px) {
          .stat-card-mobile .stat-number {
            font-size: 2rem;
          }

          .stat-title-mobile {
            font-size: 0.7rem;
          }

          .stats-grid-mobile {
            padding: 1.5rem;
          }

          .mobileign{
            margin-top: 0 !important;
            margin-bottom: 0 !important;
          }

          .cust-text {
            background: linear-gradient(90deg, #161664, #3F88BA) !important;
            color: white !important;
            padding: 8px 8px 8px 13px !important;
            border: none !important;
            transition: opacity .3s ease !important;
            letter-spacing: 1px !important;
            font-size: clamp(0.7rem, 1.1vw, 1.1rem) !important;
            margin-block: 30px !important;
            font-weight:600 !important;
          }

          .custom-height {
            width: 30px !important;
            height: 30px !important;
            background: linear-gradient(90deg, #E7F6FF, #A3CAF5) !important;
            animation-delay: 0.75s !important;
            margin-left: 1rem !important;
          }
        }

        @media screen and (min-width: 980px) and (max-width: 1366px) {
          .testTitle,.w-80{
            max-width: 100%;
          }
        }

        @media screen and (min-width: 1300px) and (max-width: 1600px) {
          .desktop-stats-container {
            display: flex;
            align-items: flex-start;
            gap: 3rem;
            min-height: 400px;
          }

          .left-content {
            flex: 0 0 45%;
            margin-top: 3.4rem;
          }

          .stat-number {
            font-size: 3rem;
            font-weight: 700;
            line-height: 1;
            margin-bottom: 0.5rem;
          }

          .stat-divider {
            width: 200px;
            height: 2px;
          }

          .stat-title {
            font-size: 1.3rem;
            font-weight: 700;
            line-height: 1.2;
            margin: 0;
            text-transform: capitalize;
          }

          .stat-description {
            font-size: 1.1rem;
            line-height: 1.3;
            margin: 0;
            color: #666;
          }
        }

        @media screen and (min-width: 1536px) and (max-width: 1919px) {
          .cust-text {
            background: linear-gradient(90deg, #161664, #3F88BA) !important;
            color: white !important;
            padding: 10px 8px 10px 15px !important;
            border: none !important;
            transition: opacity .3s ease !important;
            letter-spacing: 1px !important;
            font-size: clamp(0.7rem, 0.9rem, 1.1rem) !important;
            margin-top: 15px !important;
            font-weight: 600 !important;
          }

          .custom-height {
            width: 30px !important;
            height: 30px !important;
            background: linear-gradient(90deg, #E7F6FF, #A3CAF5) !important;
            animation-delay: 0.75s !important;
            margin-left: 1rem !important;
          }
        }
      `}</style>
    </div>
  );
}
