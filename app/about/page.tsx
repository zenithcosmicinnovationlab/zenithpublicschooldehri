import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about Zenith Public School Dehri - established ${SITE.established}, ${SITE.students} students, ${SITE.faculty} faculty. Mission, vision, message from Director ${SITE.director} and Principal ${SITE.principal}.`,
  openGraph: { title: "About Us | Zenith Public School", description: `About Zenith Public School - ${SITE.tagline}` },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumb items={[{ name: "About Us", url: "/about" }]} />
      <div className="section-padding bg-white">
        <div className="container-custom max-w-4xl space-y-16">
          <section>
            <h1 className="heading-xl text-zenith-primary">About Zenith Public School</h1>
            <p className="mt-6 text-lg text-gray-600">
              Zenith Public School, established in {SITE.established}, is a trusted name in quality
              education in Dehri, Bihar. We offer education from LKG to Class 8 in both English and
              Hindi medium, following the CBSE curriculum. With over {SITE.students} students and{" "}
              {SITE.faculty} dedicated faculty members, we focus on holistic development and
              academic excellence.
            </p>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Mission & Vision</h2>
            <p className="mt-4 text-gray-600">
              Our mission is to provide a nurturing environment where every child can achieve their
              potential. We aim to build confident, responsible citizens through quality education,
              values, and modern teaching methods. Our vision is to be the leading school in the
              region for academic and character development.
            </p>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Message from Director</h2>
            <p className="mt-2 font-semibold text-gray-900">{SITE.director}, Director</p>
            <p className="mt-4 text-gray-600">
              Education is the foundation of a bright future. At Zenith Public School, we are
              committed to providing the best learning experience for every student. Our dedicated
              teachers and modern facilities ensure that your child receives quality education in a
              safe and supportive environment. We welcome you to be part of the Zenith family.
            </p>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Message from Principal</h2>
            <p className="mt-2 font-semibold text-gray-900">{SITE.principal}, Principal</p>
            <p className="mt-4 text-gray-600">
              As Principal, I ensure that our academic and co-curricular programmes prepare
              students for the future. We focus on discipline, creativity, and critical thinking.
              Together with our parents and community, we build a strong foundation for every
              child&apos;s success.
            </p>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">School History</h2>
            <p className="mt-4 text-gray-600">
              Zenith Public School was founded in {SITE.established} under the {SITE.trust}. Since
              then, we have grown into one of the most preferred schools in Dehri, Bihar. We
              continue to upgrade our infrastructure and teaching methods to meet the needs of
              modern education while preserving values and discipline.
            </p>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Trust Information</h2>
            <p className="mt-4 text-gray-600">
              The school is run by <strong>{SITE.trust}</strong>. The trust is committed to
              providing affordable, quality education to the children of Dehri and surrounding
              areas.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
