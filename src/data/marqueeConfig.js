export const getMarqueeData = (key) => {
  const config = {
    act: {
      items: [
        "EXPERT GUIDANCE",
        "GRADE IMPROVEMENT",
        "FREE STUDY RESOURCES",
        "CAREER ADVICE",
      ],
    },
    ap: {
      items: [
        "EXPERT GUIDANCE",
        "GRADE IMPROVEMENT",
        "FREE STUDY RESOURCES",
        "CAREER ADVICE",
      ],
    },
    testSeries: {
      items: [
        "EXPERT GUIDANCE",
        "GRADE IMPROVEMENT",
        "FREE STUDY RESOURCES",
        "CAREER ADVICE",
      ],
    },
    standard: {
      items: [
        "EXPERT GUIDANCE",
        "TAILORED STUDY RESOURCES",
        "PROGRESS TRACKING",
        "PROVEN REAL RESULTS",
        "GRADE IMPROVEMENT",
      ],
    },
    homeCopy: {
      items: [
        "4.9★ GOOGLE RATING",
        "10+ YEARS OF TUTORING EXPERIENCE",
        "IB, IGCSE, A-LEVEL, AP & ACT",
        "CENTRES AT SHEIKH ZAYED ROAD & JLT",
        "ONLINE & IN-PERSON CLASSES",
        "FREE DEMO CLASS",
      ],
    },
    freedemo: {
      items: [
        "EXPERT GUIDANCE",
        "FREE STUDY RESOURCES",
        "PROGRESS TRACKING",
        "REAL RESULTS",
        "GRADE IMPROVEMENT",
      ],
    },
  };

  return config[key] || config.standard;
};
