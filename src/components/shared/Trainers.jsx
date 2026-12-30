import React, { useState, useRef } from "react";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const tutorsToShowLast = ["MASAB", "ABDUL", "DR. HAYA"]; // tutors without a photo

export default function Trainers({ trainers, title, subHeading = "OUR TUTORS" }) {
  const [showAll, setShowAll] = useState(false);
  const trainersGridRef = useRef(null);
  const navPrevRef = useRef(null);
  const navNextRef = useRef(null);
  const regularTrainers = trainers.filter(({ name }) => !tutorsToShowLast.includes(name));
  const selectedTrainers = tutorsToShowLast.flatMap((name) =>
    trainers.filter((trainer) => trainer.name === name)
  );
  const orderedTrainers = [...regularTrainers, ...selectedTrainers];
  const hasFewerTrainers = orderedTrainers.length < 5;

  const displayTrainers = showAll ? orderedTrainers : orderedTrainers.slice(0, 10);

  const handleSeeMore = () => {
    setShowAll(true);
  };

  const handleSeeLess = () => {
    setShowAll(false);
    if (trainersGridRef.current) {
      trainersGridRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentTitle = title || (
    <span className="trainersTitleInner">
      <span className="trainersTitleDesktop">
        The Best <span className="trainersHighlight">Trainers</span> For Your<br />Success Journey
      </span>
      <span className="trainersTitleMobile">
        The Best <span className="trainersHighlight">Trainers</span> For Your Success Journey
      </span>
    </span>
  );

  return (
    <>
      <style jsx global>{`
        /* Trainers Section */
        .trainersSection {
          background: var(--white-bg);
          text-align: center;
        }

        .trainersSection .trainersHeader {
          margin-bottom: 32px;
        }

        .trainersSection .trainersIcon {
          width: 24px;
          height: 24px;
          margin-right: 8px;
        }

        .trainersSection .trainersTitle {
          font-size: 2rem;
          font-weight: 700;
          max-width: 60%;
          margin: 40px auto;
          line-height: 1.1;
          text-transform: uppercase;
          color: var(--blue-color);
        }

        .trainersSection .trainersHighlight {
          background: linear-gradient(to left,
              var(--green-color),
              var(--lightgreen-color));
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .trainersSection .trainersGrid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 32px 24px;
          justify-items: center;
          margin-bottom: 36px;
          width: 70vw;
          margin: 0 auto;
          margin-bottom: 50px;
        }

        .trainersSection .trainersGrid.centered,
        .trainersSection .trainersGrid[data-fewer-trainers="true"] {
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          max-width: fit-content;
          margin: 0 auto 50px;
          justify-content: center;
        }

        .trainersSection .trainerCard {
          padding: 20px 0 30px 0;
          border-radius: 40px;
          text-align: center;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          transition: box-shadow 0.2s;
          overflow: hidden;
        }

        .trainersSection .trainerCard:nth-child(7),
        .trainersSection .trainerCard:nth-child(9) {
          translate: 0 20px;
        }

        .trainersSection .trainerCard[data-color="blue"] {
          background: linear-gradient(var(--border-color) 0%, transparent 50%);
        }

        .trainersSection .trainerCard[data-color="green"] {
          background: linear-gradient(to top,
            var(--green-text) 0%,
            transparent 70%);
        }

        .trainersSection .trainerCard[data-color="blue"]:before {
          content: "";
          width: 100%;
          height: 50%;
          position: absolute;
          bottom: 0;
          background: linear-gradient(to top,
            var(--white-bg) 50%,
            transparent);
        }

        .trainersSection .trainerCard[data-color="green"]:before {
          content: "";
          width: 100%;
          height: 50%;
          position: absolute;
          bottom: 0;
          background: linear-gradient(to top, #d7f6e6 50%, transparent);
        }

        .trainersSection .trainerName {
          font-size: 1vw;
          font-weight: 500;
          color: var(--black-color);
          margin-bottom: 8px;
          padding: 0 10px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .trainersSection .trainerImgWrap {
          width: 100%;
          height: 100%;
        }

        .trainersSection .trainerImg {
          width: 100%;
          height: 100%;
          object-fit: cover;
          aspect-ratio: 0.9;
        }

        .trainersSection .trainerSubtitle {
          font-size: 0.7vw;
          color: var(--black-color);
          opacity: 0.5;
          margin-bottom: 10px;
          position: absolute;
          z-index: 9;
          padding: 0 5px;
        }

        .trainersSection .trainerCard:nth-child(odd) .trainerSubtitle {
          bottom: 70px;
        }

        .trainersSection .trainerCard:nth-child(even) .trainerSubtitle {
          bottom: 50px;
        }

        .trainersSection .trainerExp {
          background: linear-gradient(to left, #3f88ba, var(--blue-color));
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 600;
          width: 80%;
          font-size: 1.2vw;
          padding-top: 5px;
          position: absolute;
          bottom: 35px;
          z-index: 9;
          border-top: 1px solid rgba(0, 0, 0, 0.2);
        }

        .trainersSection .trainerCard:nth-child(even) .trainerExp {
          transform: translateY(20px);
          background: linear-gradient(to left,
            var(--green-color),
            var(--lightgreen-color));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .trainersSection .trainersSeeMore {
          position: relative;
          overflow: hidden;
          margin: 0 auto;
          padding: 5px 40px;
          border-radius: 40px;
          border: 3px solid transparent;
          background-color: var(--white-color);
          background: linear-gradient(white, white) padding-box,
            linear-gradient(to right, var(--border-color), #e7f6ff) border-box;
          color: var(--blue-color);
          font-size: 1vw;
          font-weight: 700;
          letter-spacing: 1px;
          cursor: pointer;
          transition: transform 0.3s ease, color 0.3s ease;
          z-index: 1;
          margin-top: 20px;
          margin-bottom: 0;
        }

        .trainersSection .trainersSeeMore::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0%;
          width: 200%;
          height: 100%;
          background: linear-gradient(to right,
            transparent,
            #e7f6ff 60%,
            var(--border-color) 85%,
            var(--border-color));
          z-index: -1;
          transition: transform 0.6s ease-in-out;
        }

        .trainersSection .trainersSeeMore:hover::before {
          transform: translateX(-50%);
        }

        .trainersSection .trainersSeeMore * {
          position: relative;
          z-index: 1;
        }

        .trainersSection .trainersSeeMore:hover {
          color: var(--black-color);
          transform: scale(1.05);
        }

        .trainersSection .trainersSeeLess {
          position: relative;
          overflow: hidden;
          margin: 0 auto;
          padding: 5px 40px;
          border-radius: 40px;
          border: 3px solid transparent;
          background-color: var(--white-color);
          background: linear-gradient(white, white) padding-box,
            linear-gradient(to right, #e7f6ff, var(--border-color)) border-box;
          color: var(--blue-color);
          font-size: 1vw;
          font-weight: 700;
          letter-spacing: 1px;
          cursor: pointer;
          transition: transform 0.3s ease, color 0.3s ease;
          z-index: 1;
          margin-top: 20px;
          margin-bottom: 50px;
        }

        .trainersSection .trainersSeeLess::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0%;
          width: 200%;
          height: 100%;
          background: linear-gradient(to right,
            transparent,
            #e7f6ff 60%,
            var(--border-color) 85%,
            var(--border-color));
          z-index: -1;
          transition: transform 0.6s ease-in-out;
        }

        .trainersSection .trainersSeeLess:hover::before {
          transform: translateX(-50%);
        }

        .trainersSection .trainersSeeLess:hover {
          color: var(--black-color);
          transform: scale(1.05);
        }

        .trainersSection .trainersPagination {
          margin-top: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 24px;
        }

        .trainersSection .trainersPagination span {
          width: 10px;
          height: 5px;
          border-radius: 4px;
        }

        .trainersSection .customNavBtn {
          background: transparent;
          border: none;
          box-shadow: none;
          border-radius: 0;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          cursor: pointer;
          transition: none;
          padding: 0;
        }

        .trainersSection .customNavBtn img {
          width: 32px;
          height: 32px;
          object-fit: contain;
          filter: none;
        }

        .trainersSection .customNavBtn:after,
        .trainersSection .customNavBtn:after {
          display: none;
        }

        .trainersSection .trainersSwiperWrap {
          position: relative;
          padding: 0 50px;
          margin-bottom: 0;
        }

        .trainersSection .swiper-slide {
          display: flex;
          justify-content: center;
        }

        /* Swiper Custom Navigation Overrides */
        .trainersSection .swiper-button-prev,
        .trainersSection .swiper-button-next {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 40px;
          height: 40px;
          margin-top: 0;
        }

        .trainersSection .swiper-button-prev {
          left: 0;
        }

        .trainersSection .swiper-button-next {
          right: 0;
        }

        .trainersSection .swiper-button-prev:after,
        .trainersSection .swiper-button-next:after {
          content: '';
          display: none;
        }

        /* Swiper Custom Pagination Overrides */
        .trainersSection .swiper-pagination-bullet {
          width: 10px;
          height: 5px;
          border-radius: 4px;
          background: rgba(0, 0, 0, 0.2);
          opacity: 1;
          transition: background 0.3s;
          margin: 0 4px;
        }

        .trainersSection .swiper-pagination-bullet-active {
          background: var(--blue-color);
        }

        .trainersTitleDesktop {
          display: block;
        }

        .trainersTitleMobile {
          display: none;
        }

        .trainersSwiperWrapper {
          display: none;
        }

        .trainersGridWrapper {
          display: block;
        }

        @media (max-width: 1199px) {
          .trainersSection .trainerImg {
            height: 300px;
          }

          .trainersSection .trainerCard[data-color="green"] {
            margin-bottom: 20px;
          }

          .trainersSection .trainerCard[data-color="green"] .trainerExp {
            font-size: 20px;
            background: linear-gradient(to right,
              var(--lightgreen-color),
              var(--green-color));
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            bottom: 20px;
            padding-top: 10px;
          }

          .trainersSection .trainerCard:nth-child(odd) .trainerSubtitle {
            bottom: 60px;
          }

          .trainersSection .trainerCard[data-color="green"]:before {
            background: linear-gradient(to top, #d7f6e6 60%, transparent);
          }
        }

        @media (max-width: 1100px) {
          .trainersSection .trainersGrid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px 12px;
          }

          .trainersSection .trainersSubheading {
            font-size: 1.4rem;
          }

          .trainersSection .trainersTitle {
            font-size: 2rem;
          }

          .trainersTitleDesktop {
            display: none;
          }

          .trainersTitleMobile {
            display: block;
          }

          .trainersSwiperWrapper {
            display: block;
          }

          .trainersGridWrapper {
            display: none;
          }

          .trainersSection .trainerName,
          .trainersSection .trainerExp,
          .trainersSection .trainersSeeMore,
          .trainersSection .trainersSeeLess {
            font-size: 1rem;
          }

          .trainersSection .trainerSubtitle {
            font-size: 0.9rem;
          }
        }

        @media (max-width: 700px) {
        .trainersSection .swiper-slide{
              justify-content: center;
              display: flex;
          }
          .trainersSection .trainersGrid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .trainersSection .trainersSubheading {
            font-size: 15px;
          }

          .trainersSection .trainersTitle {
            font-size: 20.4px;
            line-height: 23px;
            max-width: 100%;
            margin: 20px 0;
          }

          .trainersSection .customNavBtn {
            width: 32px;
            height: 32px;
          }

          .trainersSection .trainersSwiperWrap {
            padding: 0 40px;
          }

          .trainersSection .swiper-button-prev,
          .trainersSection .swiper-button-next {
            width: 32px;
            height: 32px;
          }
        }

        @media (max-width: 575px) {
          .trainersSection .trainerImg {
            object-fit: contain;
          }
        }
      `}</style>

      <section className="trainersSection">
        <div className="container">
          <div>
            <div className="SubHeading trainersSubheading fade-in-section eyebrowTag" data-scroll data-scroll-class="is-inview" style={{ "--reveal-delay": "0.1s" }}>
              {subHeading}
            </div>
          </div>

          <h2 className="trainersTitle fade-in-section" data-scroll data-scroll-class="is-inview" style={{ "--reveal-delay": "0.2s" }}>
            {currentTitle}
          </h2>

          <div data-scroll data-scroll-class="is-inview" className="fade-in-section" style={{ "--reveal-delay": "0.2s" }}>
            <div className="trainersSwiperWrapper">
              <div className="trainersSwiperWrap">
                <Swiper
                  modules={[Navigation, Pagination]}
                  spaceBetween={24}
                  slidesPerView={1}
                  breakpoints={{
                    700: { slidesPerView: 2, spaceBetween: 24 },
                    991: { slidesPerView: 3, spaceBetween: 24 },
                  }}
                  navigation={{
                    nextEl: ".swiper-button-next",
                    prevEl: ".swiper-button-prev",
                  }}
                  pagination={{
                    clickable: true,
                    el: ".trainersPagination",
                  }}
                  onBeforeInit={(swiper) => {
                    if (swiper.params.navigation) {
                      swiper.params.navigation.prevEl = navPrevRef.current;
                      swiper.params.navigation.nextEl = navNextRef.current;
                    }
                  }}
                >
                  {orderedTrainers.map((t, index) => (
                    <SwiperSlide key={t.name}>
                      <a href="/our-team" className="nodecoration">
                        <div data-color={index % 2 === 0 ? "green" : "blue"} className="trainerCard">
                          <div className="trainerName">{t.name}</div>
                          <div className="trainerImgWrap">
                            <img src={t.img} alt={t.alt || t.name} className="trainerImg" width={812} height={1017} loading="lazy" decoding="async" />
                          </div>
                          <div className="trainerSubtitle">{t.subtitle}</div>
                          <div className="trainerExp">{t.experience}</div>
                        </div>
                      </a>
                    </SwiperSlide>
                  ))}
                </Swiper>
                <button ref={navPrevRef} className="customNavBtn swiper-button-prev">
                  <img src="/images/left-arrow-blue.webp" alt="Previous" width={57} height={57} loading="lazy" decoding="async" />
                </button>
                <button ref={navNextRef} className="customNavBtn swiper-button-next">
                  <img src="/images/right-arrow-blue.webp" alt="Next" width={57} height={57} loading="lazy" decoding="async" />
                </button>
                <div className="trainersPagination"></div>
              </div>
            </div>

            <div className="trainersGridWrapper">
              <div
                className={`trainersGrid ${hasFewerTrainers ? 'centered' : ''}`}
                ref={trainersGridRef}
                data-scroll
                data-scroll-class="is-inview"
                style={hasFewerTrainers ? {
                  gridTemplateColumns: `repeat(${orderedTrainers.length}, calc((70vw - 96px) / 5))`,
                  maxWidth: 'fit-content',
                  margin: '0 auto 50px',
                  justifyContent: 'center'
                } : {}}
              >
                {displayTrainers.map((t, i) => (
                  <div key={`${t.name}-${i}`} className="trainer-animate-item" style={{ "--reveal-delay": `${(i % 4) * 0.1}s` }}>
                    <a href="/our-team" className="nodecoration">
                      <div data-color={i % 2 === 0 ? "green" : "blue"} className="trainerCard">
                        <div className="trainerName">{t.name}</div>
                        <div className="trainerImgWrap">
                          <img src={t.img} alt={t.alt || t.name} className="trainerImg" width={812} height={1017} loading="lazy" decoding="async" />
                        </div>
                        <div className="trainerSubtitle">{t.subtitle}</div>
                        <div className="trainerExp">{t.experience}</div>
                      </div>
                    </a>
                  </div>
                ))}
              </div>
              <div data-scroll data-scroll-class="is-inview" className="fade-in-section" style={{ "--reveal-delay": "0.2s" }}>
                {orderedTrainers.length > 10 && (
                  !showAll ? (
                    <button onClick={handleSeeMore} className="trainersSeeMore">
                      SEE MORE
                    </button>
                  ) : (
                    <button onClick={handleSeeLess} className="trainersSeeLess">
                      SEE LESS
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
