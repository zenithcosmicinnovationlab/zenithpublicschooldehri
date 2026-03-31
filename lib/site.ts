/**
 * Zenith Public School - Central site data for SEO, schema, and UI
 */

export const SITE = {
  name: "Zenith Public School",
  tagline: "Building Bright Futures Since 2002",
  description:
    "A trusted English & Hindi medium school in Dehri, Bihar providing quality education from LKG to Class 8. Established 2002, 400+ students, 20+ faculty.",
  url: "https://zenithpublicschool.com",
  address: {
    full: "New GT Road, Rajputana Mohalla, Dehri, Bihar 821307, India",
    landmark: "Near New Ramdaw Hospital, Delhi Bus Stand",
    street: "New GT Road, Rajputana Mohalla",
    city: "Dehri",
    state: "Bihar",
    pin: "821307",
  },
  phone: "9334970702",
  whatsapp: "9334970702",
  email: "zenithpublicschool.dehri@gmail.com",
  established: 2002,
  registrationNumber: "23414732023826121611",
  schoolCode: "10321117303",
  trust: "Om Aditya Educational Trust",
  director: "Ajay Gupta",
  principal: "Ravi Shankar Sinha",
  medium: ["English", "Hindi"],
  classes: "LKG to Class 8",
  students: "400+",
  faculty: "20+",
  workingHours: "8:00 AM – 2:30 PM",
  summerTiming: "7:30 AM – 12:30 PM",
  winterTiming: "8:00 AM – 2:00 PM",
  curriculum: "CBSE",
} as const;

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Admissions", href: "/admissions" },
  { name: "Academics", href: "/academics" },
  { name: "Facilities", href: "/facilities" },
  { name: "Teachers", href: "/teachers" },
  { name: "Achievements", href: "/achievements" },
  { name: "Gallery", href: "/gallery" },
  { name: "Mandatory Disclosure", href: "/mandatory-disclosure" },
  { name: "Information Hub", href: "/information-hub" },
  { name: "Contact Us", href: "/contact" },
] as const;

export const WHY_ZENITH = [
  { title: "Experienced Teachers", description: "20+ qualified and dedicated faculty members." },
  { title: "Smart Classrooms", description: "Digital learning for better understanding." },
  { title: "Safe Campus with CCTV", description: "24/7 surveillance for student safety." },
  { title: "Indoor Sports", description: "Chess, Carrom, Volleyball, Kabaddi, Badminton, Ludo." },
  { title: "Strong Academic System", description: "Unit tests, half-yearly and annual exams." },
  { title: "Scholarships for Top Performers", description: "Merit-based scholarships available." },
] as const;

export const FACILITIES_LIST = [
  { title: "Smart Classroom", description: "Digital boards and modern teaching aids." },
  { title: "Computer Lab", description: "IT-enabled learning." },
  { title: "Library", description: "Well-stocked reading resources." },
  { title: "Indoor Playground", description: "Safe indoor sports area." },
  { title: "Hostel Facility", description: "Comfortable boarding for students." },
  { title: "Transport within 5 km", description: "Safe bus service." },
  { title: "CCTV Security", description: "Round-the-clock campus security." },
] as const;

export const EVENTS = [
  "Republic Day Celebration",
  "Independence Day",
  "Saraswati Puja",
  "Annual Day",
  "Sports Day",
  "Exhibition Day",
] as const;

export const GAMES = [
  "Chess",
  "Carrom",
  "Volleyball",
  "Kabaddi",
  "Badminton",
  "Ludo",
] as const;

export const FAQ_ITEMS = [
  {
    question: "What is the best school in Dehri Bihar?",
    answer:
      "Zenith Public School is one of the leading schools in Dehri, Bihar, established in 2002. It offers quality education from LKG to Class 8 in English and Hindi medium, with 400+ students and 20+ experienced faculty.",
  },
  {
    question: "Where is Zenith Public School located?",
    answer:
      "Zenith Public School is located at New GT Road, Rajputana Mohalla, Dehri, Bihar 821307, India. Landmark: Near New Ramdaw Hospital, Delhi Bus Stand.",
  },
  {
    question: "What classes are offered at Zenith Public School?",
    answer:
      "Zenith Public School offers classes from LKG (Lower Kindergarten) to Class 8. Both English and Hindi medium are available, following the CBSE curriculum.",
  },
  {
    question: "What are the admission criteria for Zenith Public School?",
    answer:
      "Minimum age for admission is 3.5 years. The process includes counselling, entrance test, admission confirmation, and background check. Documents required: passport photo, birth certificate, and transfer certificate (if applicable).",
  },
  {
    question: "Does Zenith Public School offer scholarships?",
    answer:
      "Yes, Zenith Public School offers scholarships for best performers. Contact the school for eligibility and application details.",
  },
] as const;

/** Faculty roster for /teachers — replace or extend with individual names when publishing publicly. */
export const TEACHERS = [
  { name: "Ravi Shankar Sinha", subject: "Principal", qualification: "M.Ed., Educational Leadership" },
  { name: "Academic team", subject: "LKG–Class 8 (all subjects)", qualification: "B.Ed. / qualified as per CBSE norms" },
  { name: "Primary wing", subject: "LKG–Class 2", qualification: "Nursery-trained / B.Ed." },
  { name: "Middle school faculty", subject: "Classes 3–8", qualification: "B.Ed. (subject-specialist)" },
  { name: "Mathematics & Science", subject: "STEM", qualification: "B.Ed." },
  { name: "Languages & Social Science", subject: "English, Hindi, SST", qualification: "B.Ed." },
  { name: "Computer applications", subject: "IT & digital learning", qualification: "B.Ed. / equivalent" },
  { name: "Sports & wellbeing", subject: "Physical education", qualification: "B.P.Ed." },
] as const;

