import type { NavItem, Portfolio } from "@/types/portfolio";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  ALL PORTFOLIO CONTENT LIVES HERE.
 *
 *  Source: the résumé and photographs supplied by the client.
 *  Fields set to `null` (or empty arrays) are PLACEHOLDERS — the site shows
 *  a labelled "to be added" marker for them. Replace them with real
 *  information when it is available; do not invent details.
 *
 *  Images live in /public/images. When swapping an image, update its
 *  width/height so Next.js can reserve the right space (no layout shift).
 * ─────────────────────────────────────────────────────────────────────────
 */

/** Navigation — labels mirror the original Google Sites portfolio.
 *  "Certificates & Participation" is intentionally excluded. */
export const navigation: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "education-qualification", label: "Education Qualification" },
  { id: "internship", label: "Internship" },
  { id: "professional-skills", label: "Professional Skills" },
  { id: "co-curricular-activities", label: "Co-curricular Activities" },
  { id: "contact", label: "Contact" },
];

export const portfolio: Portfolio = {
  person: {
    name: "Reem Furquan Sarang",
    firstName: "Reem",
    shortName: "Reem Sarang",
    role: "Pre-primary Educator",
    specialisms: ["Early Childhood Education", "Pre-primary Teaching"],
    greeting: "Hello, I’m",
    intro:
      "A patient, creative and dedicated educator who makes early learning joyful through stories, art, craft and play.",
    portrait: {
      src: "/images/portrait.jpg",
      alt: "Portrait of Reem Furquan Sarang, pre-primary educator, wearing glasses and a black hijab",
      width: 1200,
      height: 1600,
    },
    stats: [
      { value: "7", label: "Years of private tutoring" },
      { value: "Nursery", label: "to Senior KG" },
      { value: "2027", label: "ECEP, expected" },
    ],
  },

  about: {
    lead: "I enjoy making learning joyful through stories, art, craft and play-based activities.",
    body: [
      "I am a patient, creative and dedicated educator with hands-on experience in teaching and nurturing young children.",
      "My calm and caring nature, ability to multitask and interest in creative learning help me connect with children. I am currently pursuing the Early Childhood Education Programme (ECEP) to further develop my teaching skills and grow professionally in the field of education.",
    ],
    images: [
      {
        src: "/images/craft-workshop.jpg",
        alt: "Reem smiling while making a colourful paper craft at a classroom workshop",
        width: 899,
        height: 1599,
      },
      {
        src: "/images/never-stop-learning.jpg",
        alt: "Hand-lettered frame reading “Never stop learning because life never stops teaching”",
        width: 720,
        height: 1280,
      },
    ],
    quote: "Never stop learning, because life never stops teaching.",
  },

  education: {
    intro: "An educational journey towards becoming an early childhood educator.",
    qualifications: [
      {
        title: "Early Childhood Education Programme",
        abbreviation: "ECEP",
        institution: "Bombay Teachers’ Training College (BTTC)",
        year: "2027",
        status: "in-progress",
        note: "Currently pursuing · Expected completion April 2027",
        logo: {
          src: "/images/logo-bttc.jpg",
          alt: "Bombay Teachers’ Training College crest",
          width: 400,
          height: 400,
        },
      },
      {
        title: "Higher Secondary Certificate",
        abbreviation: "HSC",
        institution: null, // PLACEHOLDER — board / institution to be confirmed
        year: "2026",
        status: "completed",
      },
      {
        title: "Secondary School Certificate",
        abbreviation: "SSC",
        institution: null, // PLACEHOLDER — school to be confirmed
        year: "2008",
        status: "completed",
      },
    ],
    aside: {
      title: "Returning to learn",
      body: "After years of tutoring young learners, I returned to formal education — completing my HSC in 2026 and now pursuing the ECEP.",
    },
  },

  internship: {
    intro:
      "Classroom practice, teaching aids and lesson plans — the hands-on side of learning to teach young children.",
    // PLACEHOLDER — add practice-teaching placements (school, dates, highlights).
    placements: [],
    experience: [
      {
        role: "Private Tutor · Pre-primary Education",
        organisation: "Private tuition",
        period: "7 years",
        points: [
          "Provided individual and small-group tuition to children from Nursery to Senior KG.",
          "Supported early learning in alphabet recognition, language, numbers and foundational concepts.",
          "Prepared age-appropriate worksheets and engaging learning activities.",
          "Used stories, rhymes, games and hands-on activities to encourage participation.",
          "Adapted teaching to each child’s pace and learning needs while maintaining a positive environment.",
        ],
      },
      {
        role: "Junior KG Teacher",
        organisation: "The Little Scholars",
        period: "6 months · 2010",
        points: [
          "Supported classroom routines and age-appropriate learning activities for Junior KG children.",
          "Introduced foundational concepts through rhymes, stories, games and creative tasks.",
          "Encouraged participation, social interaction and positive classroom behaviour.",
          "Helped create a warm, safe and engaging learning environment.",
        ],
      },
    ],
    teachingAids: [
      { src: "/images/aid-animals-board-game.jpg", alt: "Hand-made ‘Animals’ board game with coloured question squares", caption: "Animals board game", width: 899, height: 1599 },
      { src: "/images/aid-space-chart.jpg", alt: "Navy space chart with illustrated planets, astronaut, rocket, satellite and moon", caption: "Space chart", width: 1200, height: 1600 },
      { src: "/images/aid-healthy-junk-food.jpg", alt: "Chart sorting pictures into healthy food and junk food", caption: "Healthy vs. junk food", width: 1270, height: 1600 },
      { src: "/images/aid-under-the-sea.jpg", alt: "Under-the-sea chart featuring an octopus, clownfish, starfish, crab, turtle and dolphin", caption: "Under the sea", width: 899, height: 1599 },
      { src: "/images/aid-mini-toy-shop.jpg", alt: "Mini toy shop with paper cars and yellow balls for counting", caption: "Mini toy shop", width: 1200, height: 1600 },
      { src: "/images/aid-pictorial-dictionary.jpg", alt: "Cover of an English Pictorial Dictionary A to Z with pictures", caption: "Pictorial dictionary A–Z", width: 899, height: 1599 },
      { src: "/images/aid-abu-dhabi-model.jpg", alt: "Lit diorama of Abu Dhabi showing UAE heritage, flags and landmarks", caption: "Abu Dhabi model", width: 1200, height: 1600 },
      { src: "/images/aid-addition-apples.jpg", alt: "Addition aid using apple cut-outs to show 3 + 1 = 4", caption: "Addition with apples", width: 1600, height: 1200 },
      { src: "/images/aid-articles-chart.jpg", alt: "Red chart with glitter letters showing the articles A, An and The", caption: "Articles: a, an, the", width: 1599, height: 899 },
    ],
    lessonPlans: {
      intro:
        "Handwritten lesson plans following the Engage, Explore, Explain, Elaborate and Evaluate structure — including an introduction to the letter ‘I’.",
      images: [
        { src: "/images/lesson-plan-letter-i.jpg", alt: "Handwritten lesson plan for introducing the letter I, with objectives and illustrations", caption: "Objectives & introduction", width: 1200, height: 1600 },
        { src: "/images/lesson-plan-explore.jpg", alt: "Lesson plan page with Elicit and Engage, Explore and Explain, and Elaborate and Extend stages", caption: "Engage · Explore · Extend", width: 1200, height: 1600 },
        { src: "/images/lesson-plan-engage.jpg", alt: "Lesson plan table showing teacher and student activities for the Engage stage", caption: "Teacher & student activity", width: 899, height: 1599 },
        { src: "/images/lesson-plan-evaluate.jpg", alt: "Lesson plan page with Evaluate, Recapitulation and Home Assignment sections", caption: "Evaluate & recap", width: 1200, height: 1600 },
      ],
    },
  },

  skills: {
    intro: "The skills and qualities I bring to every early-years classroom.",
    image: {
      src: "/images/aid-hippo-puppet.jpg",
      alt: "Hand-made yellow hippo puppet used as a classroom teaching aid",
      width: 1200,
      height: 1600,
    },
    core: [
      "Pre-primary teaching",
      "Classroom & child management",
      "Play-based learning",
      "Art & craft activity planning",
      "Creative teaching aids",
      "Storytelling & rhymes",
      "Early literacy & numeracy",
      "Lesson & activity preparation",
      "Parent communication",
      "Multitasking & time management",
    ],
    strengths: [
      "Patient, calm and approachable",
      "Nurturing and empathetic",
      "Creative and resourceful",
      "Adaptable and responsible",
      "Organised and eager to learn",
    ],
  },

  coCurricular: {
    intro: "Workshops, presentations and college life beyond the lesson plan.",
    gallery: [
      { src: "/images/class-presentation.jpg", alt: "Reem presenting with two classmates in front of a projected slide at BTTC", caption: "Presenting with peers at BTTC", width: 1200, height: 1600 },
      { src: "/images/group-activity.jpg", alt: "Reem working with classmates around a table during a group activity", caption: "Group activity", width: 1280, height: 720 },
      { src: "/images/space-chart-exhibit.jpg", alt: "Reem discussing a space-themed teaching aid with a faculty member", caption: "Sharing a space-themed teaching aid", width: 1057, height: 1216 },
      { src: "/images/ecep-class-group.jpg", alt: "Large group photo of students and faculty in a BTTC classroom", caption: "With classmates and faculty", width: 1600, height: 1200 },
      { src: "/images/ecep-class-seated.jpg", alt: "Group photo of students and faculty seated and standing in a BTTC classroom", caption: "A day at BTTC", width: 1600, height: 1200 },
    ],
    achievements: [
      "Actively participated in ECEP college cultural activities and presentations, including a stage skit.",
      "Built seven years of private tutoring experience focused on pre-primary learners.",
      "Successfully returned to formal education, completed HSC in 2026 and am currently pursuing ECEP.",
    ],
    hobbies: [
      "Arts & crafts",
      "Creative DIY",
      "Cooking & new recipes",
      "Designing teaching aids",
      "New teaching techniques",
      "Storytelling",
    ],
  },

  contact: {
    heading: "Let’s work together",
    intro:
      "I’d love to hear about teaching opportunities, collaborations or anything early-years. Reach out — I’ll get back to you soon.",
    email: "reem.sarang@gmail.com",
    phone: "+91 98207 36631",
    phoneHref: "+919820736631",
    location: null, // PLACEHOLDER — city / area to be confirmed
    cvUrl: null, // PLACEHOLDER — add a PDF to /public/cv and set the path here
    image: {
      src: "/images/portrait.jpg",
      alt: "Reem Furquan Sarang",
      width: 1200,
      height: 1600,
    },
  },
};
