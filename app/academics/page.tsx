import type { Metadata } from "next";
import Link from "next/link";
import { SITE, GAMES } from "@/lib/site";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Academics",
  description: `Academics at Zenith Public School: LKG to Class 8, English & Hindi medium, CBSE curriculum, examination system, co-curricular activities, indoor sports (${GAMES.join(", ")}).`,
  openGraph: { title: "Academics | Zenith Public School", description: "Programmes, curriculum, exams, and co-curricular activities." },
};

const PROGRAMS = ["LKG", "UKG", "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8"];

export default function AcademicsPage() {
  return (
    <>
      <Breadcrumb items={[{ name: "Academics", url: "/academics" }]} />
      <div className="section-padding bg-white">
        <div className="container-custom max-w-4xl space-y-16">
          <section>
            <h1 className="heading-xl text-zenith-primary">Academics</h1>
            <p className="mt-6 text-lg text-gray-600">
              Zenith Public School offers quality education from LKG to Class 8 in both English and
              Hindi medium, following the CBSE curriculum.
            </p>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Programmes</h2>
            <p className="mt-2 text-gray-600">We offer the following classes:</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {PROGRAMS.map((p) => (
                <li
                  key={p}
                  className="rounded-full bg-zenith-primary/10 px-4 py-2 text-sm font-medium text-zenith-primary"
                >
                  {p}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Curriculum</h2>
            <p className="mt-4 text-gray-600">
              We follow the <strong>CBSE (Central Board of Secondary Education)</strong> curriculum.
              Both English and Hindi medium are available. Our teaching methods combine traditional
              values with modern pedagogy.
            </p>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Examination System</h2>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-700">
              <li>Monthly Unit Tests</li>
              <li>Half-Yearly Examinations</li>
              <li>Annual Examinations</li>
            </ul>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Co-curricular Activities & Indoor Sports</h2>
            <p className="mt-4 text-gray-600">
              We encourage physical and creative development through indoor sports and activities.
              Games offered include:
            </p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {GAMES.map((g) => (
                <li
                  key={g}
                  className="rounded-lg bg-gray-100 px-4 py-2 text-gray-700"
                >
                  {g}
                </li>
              ))}
            </ul>
          </section>

          <div className="flex gap-4">
            <Link href="/admissions" className="btn-primary">
              Apply for Admission
            </Link>
            <Link href="/facilities" className="btn-outline">
              View Facilities
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
