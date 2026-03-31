import type { Metadata } from "next";
import { SITE, FACILITIES_LIST } from "@/lib/site";
import Breadcrumb from "@/components/Breadcrumb";
import FacilityCard from "@/components/FacilityCard";

export const metadata: Metadata = {
  title: "Facilities",
  description: `Facilities at Zenith Public School: 13 classrooms, smart classroom, computer lab, library, indoor playground, hostel, transport, CCTV. Science lab coming soon.`,
  openGraph: { title: "Facilities | Zenith Public School", description: "Infrastructure and facilities." },
};

const INFRA = [
  "13 Classrooms",
  "Computer Lab",
  "Office Room",
  "Clerk Room",
  "Indoor Playground",
];

export default function FacilitiesPage() {
  return (
    <>
      <Breadcrumb items={[{ name: "Facilities", url: "/facilities" }]} />
      <div className="section-padding bg-white">
        <div className="container-custom max-w-4xl space-y-16">
          <section>
            <h1 className="heading-xl text-zenith-primary">Facilities</h1>
            <p className="mt-6 text-lg text-gray-600">
              Zenith Public School provides modern infrastructure and facilities for a safe,
              conducive learning environment.
            </p>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Infrastructure</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {INFRA.map((item) => (
                <li
                  key={item}
                  className="rounded-lg bg-zenith-primary/10 px-4 py-2 font-medium text-zenith-primary"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Our Facilities</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {FACILITIES_LIST.map((item, i) => (
                <FacilityCard
                  key={i}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>
          </section>

          <section className="rounded-2xl border-2 border-zenith-secondary/30 bg-zenith-secondary/5 p-8">
            <h2 className="heading-lg text-zenith-primary">Future Expansion</h2>
            <p className="mt-4 text-gray-700">
              <strong>Science Lab – Coming Soon.</strong> We are expanding our infrastructure to
              include a fully equipped science laboratory for practical learning.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
