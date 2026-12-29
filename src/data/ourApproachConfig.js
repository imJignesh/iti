export const getOurApproachData = (key) => {
  const config = {
    "a-level": {
      title: "How We Make A-Levels Learning Truly",
      highlightText: "Effective",
      items: [
        {
          heading: "TRAINING",
          text: "Engaging expert-led sessions to build a solid academic base.",
        },
        {
          heading: "RESOURCES",
          text: "Extensive learning materials that aid independent preparation.",
        },
        {
          heading: "TESTING",
          text: "Ongoing assessments & mocks to fine-tune exam strategies.",
        },
      ],
    },
    igcse: {
      title: "What Makes Our IGCSE Tutors in Dubai",
      highlightText: "Different",
      description: "Most students don't struggle because they're not clever enough. They struggle because nobody has shown them where they're losing marks. That's what we focus on.",
      items: [
        {
          heading: "TRAINING",
          text: "Every lesson follows your child’s exact exam board and syllabus.",
        },
        {
          heading: "RESOURCES",
          text: "Notes and worksheets matched to Cambridge, Edexcel or OxfordAQA specifications.",
        },
        {
          heading: "TESTING",
          text: "Timed topic tests and mock papers make exam day feel familiar.",
        },
      ],
    },
    ibdp: {
      title: "How We Support Your Child at Every",
      highlightText: "IBDP Step",
      items: [
        {
          heading: "TRAINING",
          text: "Learn from expert IBDP tutors in Dubai who make tough topics easy and build strong basics.",
        },
        {
          heading: "RESOURCES",
          text: "Simple notes and practice questions made for the IB, so you can study at your own pace.",
        },
        {
          heading: "TESTING",
          text: "Regular mock exams show your progress and help you fix weak areas before the real exam.",
        },
      ],
    },
    ibc: {
      subHeading: "OUR APPROACH",
      title: "How We Help Students Understand the IB",
      highlightText: "Curriculum",
      items: [
        {
          heading: "Training",
          text: "Lessons built around your child, so tough IB concepts finally make sense and the gaps get filled.",
        },
        {
          heading: "Resources",
          text: "IB-focused notes and past paper questions that students can pick up and revise from on their own.",
        },
        {
          heading: "Testing",
          text: "Regular assessments and mock exams, with feedback that shows what still needs work.",
        },
      ],
    },
    "ibc-copy": {
      title: "How We Make IB Learning Truly",
      highlightText: "Effective",
      items: [
        {
          heading: "TRAINING",
          text: "Interactive lessons led by experts to build strong foundations.",
        },
        {
          heading: "RESOURCES",
          text: "Comprehensive study guides to support independent learning.",
        },
        {
          heading: "TESTING",
          text: "Regular tests & mocks to measure growth & sharpen exam skills.",
        },
      ],
    },
    act: {
      subHeading: "OUR APPROACH",
      title: "How Our ACT Tutors in Dubai Make Preparation More",
      highlightText: "Effective",
      items: [
        {
          heading: "Training",
          text: "Develop subject knowledge and exam techniques through expert-led lessons.",
        },
        {
          heading: "Resources",
          text: "Strengthen independent learning with targeted study guides and practice questions.",
        },
        {
          heading: "Testing",
          text: "Identify learning gaps and track improvement through regular mock tests.",
        },
      ],
    },
    ap: {
      title: "How We Make AP Learning Work",
      highlightText: "for You",
      items: [
        {
          heading: "TRAINING",
          text: "Your tutor teaches each unit from the College Board course framework, so the concepts make sense before the practice questions start.",
        },
        {
          heading: "FREQUENCY",
          text: "Weekly classes through the school year keep revision steady. It is far easier than trying to cover a whole course in April.",
        },
        {
          heading: "TESTING",
          text: "Unit tests and full mock exams show exactly where marks are going missing. Your tutor then changes the plan around those gaps.",
        },
      ],
    },
    bc: {
      subHeading: "OUR TEACHING APPROACH",
      title: "Making British Curriculum Learning More",
      highlightText: "Effective",
      items: [
        {
          heading: "TRAINING",
          text: "Subject-focused lessons that simplify difficult concepts and address individual learning gaps.",
        },
        {
          heading: "RESOURCES",
          text: "Exam-board-specific worksheets, revision materials and past papers for independent study.",
        },
        {
          heading: "TESTING",
          text: "Regular assessments and mock exams to monitor understanding and refine exam technique.",
        },
      ],
    },
    myp: {
      title: "What Makes Our IB MYP Tutors in Dubai",
      highlightText: "Different",
      items: [
        {
          heading: "TRAINING",
          text: "Expert sessions that explain difficult concepts and strengthen subject knowledge.",
        },
        {
          heading: "RESOURCES",
          text: "Study guides and worksheets to support independent learning and revision.",
        },
        {
          heading: "TESTING",
          text: "Regular assessments to check progress and prepare students for MYP examinations.",
        },
      ],
    },
    homeschooling: {
      title: "What Makes Our Homeschooling Tutors in Dubai",
      highlightText: "Different",
      items: [
        {
          heading: "TRAINING",
          text: "Structured, tutor-led sessions built around your child's IGCSE homeschooling or A-Level syllabus, not a generic grade level.",
        },
        {
          heading: "RESOURCES",
          text: "Comprehensive study materials matched to Cambridge (CAIE) and Pearson Edexcel specifications.",
        },
        {
          heading: "TESTING",
          text: "Regular assessments and mock exams to sharpen exam technique ahead of private candidate IGCSE sittings at British Council exam centres.",
        },
      ],
    },
    aboutus: {
      title: "Not Just Better Grades, A Journey Of",
      highlightText: "Consistent Progress",
      items: [
        {
          heading: "TRAINING",
          text: "Expert-led sessions focused on concept clarity & real learning.",
        },
        {
          heading: "RESOURCES",
          text: "Curriculum-aligned materials tailored for effective self-study.",
        },
        {
          heading: "TESTING",
          text: "Frequent assessments to track progress & boost performance.",
        },
      ],
    },
    maths: {
      title: "How Our Maths Tuition",
      highlightText: "Works",
      items: [
        {
          heading: "TRAINING",
          text: "Your maths tutor explains each topic in simple words first, and then you solve questions together.",
        },
        {
          heading: "RESOURCES",
          text: "Tailored study resources and past papers for your own exam board show you exactly what to revise.",
        },
        {
          heading: "TESTING",
          text: "Past paper questions are marked against the official mark scheme, and then your tutor goes through every mistake with you.",
        },
      ],
    },
    privateTutors: {
      subHeading: "Focused help. Faster progress.",
      title: "Benefits of Choosing a Private Tutor in",
      highlightText: "Dubai",
      items: [
        {
          heading: "Attention that's all your child's",
          text: "Your child can ask anything and learn at their own pace.",
        },
        {
          heading: "Lessons built around their needs",
          text: "Your tutor focuses on exactly where your child is stuck.",
        },
        {
          heading: "Confidence that carries into exams",
          text: "Regular practice and honest feedback help students feel prepared.",
        },
      ],
    },
    tutorsDubai: {
      subHeading: "Our Approach",
      title: "Three Habits Behind Every Grade We",
      highlightText: "Help Lift",
      items: [
        {
          heading: "TRAINING",
          text: "Expert-led sessions focus on understanding each concept, not memorising it.",
        },
        {
          heading: "RESOURCES",
          text: "Study material matched to the curriculum gives your child something solid to revise from.",
        },
        {
          heading: "TESTING",
          text: "Frequent assessments show what is improving and what needs more work.",
        },
      ],
    },
    spanish: {
      subHeading: "Our approach",
      title: "Lessons Built Around How You Actually",
      highlightText: "Learn",
      items: [
        {
          heading: "Teaching",
          text: "One tutor works with you, at your pace, on the parts of Spanish you find hard.",
        },
        {
          heading: "Study material",
          text: "Study resources and past papers that match your own exam board.",
        },
        {
          heading: "Practice tests",
          text: "Full mock orals and past paper audio, so the real day feels familiar.",
        },
      ],
    },
    physics: {
      subHeading: "Our Approach",
      title: "A Smarter Way to Learn Physics in",
      highlightText: "Dubai",
      items: [
        {
          heading: "Step 1: Assess Your Level",
          text: "Our private physics tutor checks your strengths, gaps, and exam goals first.",
        },
        {
          heading: "Step 2: Build a Personalized Plan",
          text: "We create a custom roadmap, whether you need an A-level physics tutor or an IB physics online tutor.",
        },
        {
          heading: "Step 3: Teach, Practice, and Track",
          text: "Your physics tutor in Dubai explains clearly, practices past papers, and shares regular progress updates.",
        },
      ],
    },
    testSeries: {
      subHeading: "OUR APPROACH",
      title: "How We Make Mock Exam Preparation More",
      highlightText: "Effective",
      items: [
        {
          heading: "PRACTICE",
          text: "Work through curriculum-specific questions that reflect the format and requirements of your final examinations.",
        },
        {
          heading: "ASSESSMENT",
          text: "Complete timed papers under supervised conditions to assess your subject knowledge and examination technique.",
        },
        {
          heading: "FEEDBACK",
          text: "Understand where you lose marks through detailed corrections, performance reviews and subject-specific tutor feedback.",
        },
      ],
    },
    economics: {
      subHeading: "Our Approach",
      title: "Helping Economics Make More Sense to",
      highlightText: "You",
      items: [
        {
          heading: "TRAINING",
          text: "Understand economic ideas through simple explanations, real-life examples and guided discussions.",
        },
        {
          heading: "RESOURCES",
          text: "Revise with syllabus-based worksheets, helpful study notes and handpicked past papers.",
        },
        {
          heading: "TESTING",
          text: "Try exam-style questions, then check your answers to see what needs work.",
        },
      ],
    },
    business: {
      subHeading: "Our Approach",
      title: "How We Help You Get Better at",
      highlightText: "Business Studies",
      items: [
        {
          heading: "TRAINING",
          text: "We explain business ideas in simple words, use real-life examples and get you involved in every lesson.",
        },
        {
          heading: "RESOURCES",
          text: "You get case studies, worksheets, past exam papers and other study material that matches your curriculum.",
        },
        {
          heading: "TESTING",
          text: "We check your progress with regular tests and mock exams, then tell you exactly where you need more work.",
        },
      ],
    },
    accounting: {
      subHeading: "OUR APPROACH",
      title: "How Our Accounting Tutors in Dubai Help",
      highlightText: "Students Learn",
      items: [
        {
          heading: "Training",
          text: "Work through accounting principles and calculations with an experienced subject tutor.",
        },
        {
          heading: "Resources",
          text: "Practise with syllabus-specific notes, worksheets and past examination questions.",
        },
        {
          heading: "Testing",
          text: "Check understanding, identify recurring mistakes and improve exam technique through assessments.",
        },
      ],
    },
    biology: {
      subHeading: "How We Teach",
      title: "How We Help Students Make Sense of",
      highlightText: "Biology",
      items: [
        {
          heading: "Training",
          text: "Tutors use diagrams to explain complex processes one step at a time.",
        },
        {
          heading: "Resources",
          text: "Students revisit difficult topics with study materials matched to their course.",
        },
        {
          heading: "Testing",
          text: "Past paper reviews show students where they lost marks and why.",
        },
      ],
    },
    chemistry: {
      subHeading: "Our teaching approach",
      title: "How we help your child work through a",
      highlightText: "Chemistry question",
      items: [
        {
          heading: "Teaching",
          text: "Your child can use a balanced equation to find the correct mole ratio.",
        },
        {
          heading: "Resources",
          text: "Past papers give students practice with the calculations their exam board asks for.",
        },
        {
          heading: "Assessment",
          text: "Tutors can review written answers to see where your child is losing marks.",
        },
      ],
    },
    english: {
      subHeading: "Our approach",
      title: "What happens in an",
      highlightText: "English lesson?",
      items: [
        {
          heading: "Close reading",
          text: "Read a short passage together and pick out the words that matter.",
        },
        {
          heading: "Essay writing",
          text: "Build a paragraph around one idea and support it with a quotation.",
        },
        {
          heading: "Exam practice",
          text: "Answer a timed question and see where the mark scheme awards credit.",
        },
      ],
    },
  };

  return config[key];
};
