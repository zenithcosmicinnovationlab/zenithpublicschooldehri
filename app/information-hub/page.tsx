import type { Metadata } from "next";
import Link from "next/link";
import { SITE, EVENTS } from "@/lib/site";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Information Hub",
  description: "Academic calendar, school uniform, admission guidelines, events at Zenith Public School Dehri.",
  openGraph: { title: "Information Hub | Zenith Public School", description: "Academic calendar, uniform, guidelines, events." },
};

export default function InformationHubPage() {
  return (
    <>
      <Breadcrumb items={[{ name: "Information Hub", url: "/information-hub" }]} />
      <div className="section-padding bg-white">
        <div className="container-custom max-w-4xl space-y-16">
          <section>
            <h1 className="heading-xl text-zenith-primary">Information Hub</h1>
            <p className="mt-6 text-lg text-gray-600">
              Quick access to academic calendar, uniform, admission guidelines, and events.
            </p>
          </section>

          <section id="academic-calendar">
            <h2 className="heading-lg text-zenith-primary">Academic Calendar</h2>
            <p className="mt-4 text-gray-600">
              The academic year runs as per CBSE guidelines. Unit tests, half-yearly and annual
              examinations are scheduled accordingly. For the exact calendar, please contact the
              school office or visit during working hours: <strong>{SITE.workingHours}</strong>.
              Summer timing: {SITE.summerTiming}. Winter timing: {SITE.winterTiming}.
            </p>
          </section>

          <section id="uniform">
            <h2 className="heading-lg text-zenith-primary">School Uniform</h2>
            <p className="mt-4 text-gray-600">
              Students are required to wear the prescribed school uniform. Uniform details and
              availability can be obtained from the school office. Wearing uniform is mandatory on
              all working days and during school events.
            </p>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Admission Guidelines</h2>
            <p className="mt-4 text-gray-600">
              Minimum age for admission is 3.5 years. Process includes counselling, entrance test,
              admission confirmation and background check. Required documents: passport photo, birth
              certificate, transfer certificate (if applicable). Scholarships available for best
              performers.
            </p>
            <Link href="/admissions" className="btn-primary mt-4">
              Apply for Admission
            </Link>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Events</h2>
            <p className="mt-4 text-gray-600">Key events celebrated at Zenith Public School:</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {EVENTS.map((event) => (
                <li
                  key={event}
                  className="rounded-full bg-zenith-primary/10 px-4 py-2 text-sm font-medium text-zenith-primary"
                >
                  {event}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
