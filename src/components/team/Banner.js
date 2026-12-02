"use client";

import Image from "next/image";

export default function TeamBanner() {
  return (
    <section
      className="team-banner team fade-in-section"
      data-scroll
      data-scroll-class="is-inview"
      data-scroll-repeat
      style={{
        "--reveal-delay": "0.2s",
      }}
    >
      <Image
        src="/images/course-gallery/ignite-team-group.webp"
        alt="The Ignite Training Institute team at the Dubai centre"
        fill
        priority
        className="desktop-banner-img"
        style={{ objectFit: 'cover' }}
      />
      <Image
        src="/images/course-gallery/ignite-team-group.webp"
        alt="The Ignite Training Institute team at the Dubai centre"
        fill
        priority
        className="mobile-banner-img"
        style={{ objectFit: 'cover' }}
      />
      {/* Dark overlay */}
      <div className="dark-overlay"></div>

      <div className="overlay">
        <h1
          className="heading"
          style={{
            background: "linear-gradient(90deg, #EDFFF4, #A6EAC7)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          OUR TEAM
        </h1>
        <p className="subHeading">
          <a href="/" style={{ color: "inherit", textDecoration: "none" }}>HOME</a> // OUR TEAM
        </p>
      </div>
    </section>
  );
}
