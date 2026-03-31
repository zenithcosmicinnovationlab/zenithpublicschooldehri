/**
 * Assets in public/images/schoolimages — use schoolImageSrc() for URL encoding (spaces in filenames).
 */
export const SCHOOL_IMAGES = {
  schoolFront: "School image front zenith public school dehri on sone.jpeg",
  schoolFront2: "school front 2 zenith public school dehri on sone.jpeg",
  computerLab: "computerlab_zenith_public_school_dehri_on_sone.jpeg",
  teacherGroup: "teacher group photo zenith public school dehri on sone.jpeg",
  classTeaching:
    "teacher teaching in classroom_with_students_zenith_public_school_dehri_on_sone.jpeg",
  studentsDiscipline:
    "students_in_school_premises_with_proper_dress_discipline_zenith_public_school_dehri_on_sone.jpeg",
  principal: "principal sir zenith public school dehri on sone.jpeg",
  boysDresscode: "boys_dresscode_zenith_public_school_dehri_on_sone.jpeg",
  girlsDresscode: "girls_dresscode_zenith_public_school_dehri_on_sone.jpeg",
} as const;

export function schoolImageSrc(filename: string): string {
  return `/images/schoolimages/${encodeURIComponent(filename)}`;
}

/** Homepage gallery preview — six distinct campus moments. */
export const GALLERY_PREVIEW_ITEMS = [
  {
    file: SCHOOL_IMAGES.schoolFront2,
    alt: "Second view of Zenith Public School frontage, Dehri",
  },
  {
    file: SCHOOL_IMAGES.classTeaching,
    alt: "Teacher teaching students in a classroom at Zenith Public School",
  },
  {
    file: SCHOOL_IMAGES.studentsDiscipline,
    alt: "Students on school premises in uniform with discipline",
  },
  {
    file: SCHOOL_IMAGES.computerLab,
    alt: "Computer lab for IT-enabled learning",
  },
  {
    file: SCHOOL_IMAGES.teacherGroup,
    alt: "Zenith Public School faculty group",
  },
  {
    file: SCHOOL_IMAGES.boysDresscode,
    alt: "Boys’ uniform and dress code at Zenith Public School",
  },
] as const;

/** Full gallery page — every photo from public/images/schoolimages. */
export const GALLERY_ALL_ITEMS = [
  {
    file: SCHOOL_IMAGES.schoolFront,
    alt: "Zenith Public School main building and entrance, Dehri on Sone",
  },
  {
    file: SCHOOL_IMAGES.schoolFront2,
    alt: "Additional view of Zenith Public School frontage",
  },
  {
    file: SCHOOL_IMAGES.classTeaching,
    alt: "Teacher teaching students in a classroom",
  },
  {
    file: SCHOOL_IMAGES.studentsDiscipline,
    alt: "Students on school premises in uniform",
  },
  {
    file: SCHOOL_IMAGES.computerLab,
    alt: "Computer lab at Zenith Public School",
  },
  {
    file: SCHOOL_IMAGES.teacherGroup,
    alt: "Faculty group photo",
  },
  {
    file: SCHOOL_IMAGES.principal,
    alt: "Principal of Zenith Public School, Dehri",
  },
  {
    file: SCHOOL_IMAGES.boysDresscode,
    alt: "Boys’ school uniform dress code",
  },
  {
    file: SCHOOL_IMAGES.girlsDresscode,
    alt: "Girls’ school uniform dress code",
  },
] as const;
