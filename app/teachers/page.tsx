import type { Metadata } from "next";
import { SITE, TEACHERS } from "@/lib/site";
import Breadcrumb from "@/components/Breadcrumb";
import TeacherCard from "@/components/TeacherCard";

export const metadata: Metadata = {
  title: "Teachers",
  description: `Meet our faculty at Zenith Public School - ${SITE.faculty} experienced teachers. Student-focused learning, qualified staff.`,
  openGraph: { title: "Teachers | Zenith Public School", description: "Our faculty and staff." },
};

export default function TeachersPage() {
  return (
    <>
      <Breadcrumb items={[{ name: "Teachers", url: "/teachers" }]} />
      <div className="section-padding bg-white">
        <div className="container-custom">
          <section className="mx-auto max-w-3xl text-center">
            <h1 className="heading-xl text-zenith-primary">Our Teachers</h1>
            <p className="mt-6 text-lg text-gray-600">
              {SITE.faculty} experienced faculty dedicated to student-focused learning and
              academic excellence.
            </p>
          </section>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {TEACHERS.map((t, i) => (
              <TeacherCard
                key={i}
                name={t.name}
                subject={t.subject}
                qualification={t.qualification}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
