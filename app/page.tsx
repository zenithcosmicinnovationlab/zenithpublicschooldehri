import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import CTA from "@/components/CTA";
import Gallery from "@/components/Gallery";
import FacilityCard from "@/components/FacilityCard";
import AchievementsSection from "@/components/AchievementsSection"; // ← Add this line

import {
  SITE,
  WHY_ZENITH,
  FACILITIES_LIST,
  EVENTS,
  FAQ_ITEMS,
} from "@/lib/site";
import { SCHOOL_IMAGES, schoolImageSrc } from "@/lib/school-images";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section
        aria-label="School at a glance"
        className="relative z-10 border-b border-gray-100 bg-white py-10 shadow-[0_4px_24px_-8px_rgba(30,58,138,0.12)]"
      >
        <div className="container-custom grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-6">
          {[
            { value: String(SITE.established), label: "Year established" },
            { value: SITE.students, label: "Students enrolled" },
            { value: SITE.faculty, label: "Faculty members" },
            { value: "LKG–8", label: "Classes offered" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-bold tracking-tight text-zenith-primary md:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-gray-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About + campus life */}
      <section className="section-padding bg-gradient-to-b from-white to-slate-50/80">
        <div className="container-custom">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 lg:order-1">
              <p className="text-sm font-semibold uppercase tracking-wider text-zenith-secondary">About us</p>
              <h2 className="heading-lg mt-2 text-zenith-primary">A pillar of quality education in Dehri</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Established in {SITE.established}, Zenith Public School has served families in Dehri, Bihar with
                care and academic rigour. With over <strong>{SITE.students}</strong> students and{" "}
                <strong>{SITE.faculty}</strong> dedicated faculty, we follow the CBSE curriculum and offer both
                English and Hindi medium from LKG to Class 8.
              </p>
              <Link href="/about" className="btn-primary mt-8">
                Learn more
              </Link>
            </div>
            <figure className="order-1 lg:order-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5">
                <Image
                  src={schoolImageSrc(SCHOOL_IMAGES.studentsDiscipline)}
                  alt="Students at Zenith Public School in uniform on the school premises"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <figcaption className="mt-3 text-center text-sm text-gray-500">
                Discipline, dress code, and a safe environment every day.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Why Zenith */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-zenith-secondary">Why Zenith</p>
            <h2 className="heading-lg mt-2 text-zenith-primary">Holistic growth for every child</h2>
            <p className="mt-3 text-gray-600">
              We blend strong academics with values, safety, and modern learning tools.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {WHY_ZENITH.map((item, i) => (
              <FacilityCard key={i} title={item.title} description={item.description} />
            ))}
          </div>
        </div>
      </section>

      {/* Academics + classroom */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <figure className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5">
                <Image
                  src={schoolImageSrc(SCHOOL_IMAGES.classTeaching)}
                  alt="Teacher teaching students in a classroom at Zenith Public School"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </figure>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-zenith-secondary">Academics</p>
              <h2 className="heading-lg mt-2 text-zenith-primary">Structured learning, clear milestones</h2>
              <p className="mt-3 text-gray-600">
                {SITE.classes} • English & Hindi medium • {SITE.curriculum} curriculum
              </p>
              <ul className="mt-8 space-y-4 text-gray-700">
                {["Monthly unit tests", "Half-yearly examinations", "Annual examinations"].map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span
                      className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-zenith-secondary"
                      aria-hidden
                    />
                    {line}
                  </li>
                ))}
              </ul>
              <Link href="/academics" className="btn-primary mt-8">
                View academics
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities — featured lab + grid */}
      <section className="section-padding bg-gradient-to-b from-slate-50 to-white">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-zenith-secondary">Campus</p>
            <h2 className="heading-lg mt-2 text-zenith-primary">Facilities that support learning</h2>
            <p className="mt-3 text-gray-600">Modern infrastructure for classrooms, labs, and student wellbeing.</p>
          </div>
          <div className="mt-10 overflow-hidden rounded-3xl bg-zenith-primary shadow-xl ring-1 ring-black/10">
            <div className="grid lg:grid-cols-2">
              <div className="relative min-h-[240px] lg:min-h-[320px]">
                <Image
                  src={schoolImageSrc(SCHOOL_IMAGES.computerLab)}
                  alt="Computer lab at Zenith Public School for IT-enabled learning"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col justify-center p-8 text-white md:p-12">
                <h3 className="text-2xl font-semibold">Computer lab & digital learning</h3>
                <p className="mt-3 text-white/90 leading-relaxed">
                  Hands-on IT skills and digital resources complement classroom teaching across grades.
                </p>
                <Link
                  href="/facilities"
                  className="mt-6 inline-flex w-fit items-center rounded-lg bg-zenith-secondary px-6 py-3 font-medium text-white transition hover:bg-zenith-secondary-light"
                >
                  Explore all facilities
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {FACILITIES_LIST.map((item, i) => (
              <FacilityCard key={i} title={item.title} description={item.description} />
            ))}
          </div>
        </div>
      </section>

      {/* Teachers */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-zenith-secondary">Our people</p>
            <h2 className="heading-lg mt-2 text-zenith-primary">Experienced, caring faculty</h2>
            <p className="mt-3 text-gray-600">
              {SITE.faculty} qualified teachers focused on every learner&apos;s progress.
            </p>
          </div>
          <div className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5">
            <div className="relative aspect-[21/9] min-h-[200px] sm:aspect-[2/1]">
              <Image
                src={schoolImageSrc(SCHOOL_IMAGES.teacherGroup)}
                alt="Group photo of teachers at Zenith Public School"
                fill
                className="object-cover object-[center_25%]"
                sizes="(max-width: 1024px) 100vw, 1024px"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-zenith-primary/90 via-zenith-primary/20 to-transparent"
                aria-hidden
              />
            </div>
            <p className="absolute bottom-4 left-4 right-4 text-center text-sm font-medium text-white drop-shadow md:text-base">
              Dedicated educators guiding students in Dehri, Bihar
            </p>
          </div>
          
          <div className="mt-10 text-center">
            <Link href="/teachers" className="btn-primary">
              Meet our faculty
            </Link>
          </div>
        </div>
      </section>

      {/* Principal + uniform */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-16">
            <article className="flex flex-col overflow-hidden rounded-3xl bg-white p-8 shadow-lg ring-1 ring-black/5 md:p-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-zenith-secondary">Leadership</p>
              <h2 className="heading-lg mt-2 text-zenith-primary">From the principal&apos;s desk</h2>
              <div className="mt-8 flex flex-1 flex-col gap-6 sm:flex-row sm:items-start">
                <div className="relative mx-auto h-44 w-36 shrink-0 overflow-hidden rounded-2xl shadow-md ring-1 ring-black/5 sm:mx-0">
                  <Image
                    src={schoolImageSrc(SCHOOL_IMAGES.principal)}
                    alt={`${SITE.principal}, Principal of Zenith Public School`}
                    fill
                    className="object-cover object-top"
                    sizes="144px"
                  />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{SITE.principal}</p>
                  <p className="text-sm text-gray-500">Principal</p>
                  <p className="mt-4 text-gray-600 leading-relaxed">
                    We are committed to nurturing confident learners in a supportive environment aligned with
                    CBSE goals and our community&apos;s values.
                  </p>
                  <Link href="/about" className="btn-outline mt-6 border-zenith-primary text-zenith-primary">
                    About the school
                  </Link>
                </div>
              </div>
            </article>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-zenith-secondary">Uniform</p>
              <h2 className="heading-lg mt-2 text-zenith-primary">Dress code &amp; discipline</h2>
              <p className="mt-3 text-gray-600">
                Clear expectations help students take pride in belonging to Zenith Public School.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <figure className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5">
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={schoolImageSrc(SCHOOL_IMAGES.boysDresscode)}
                      alt="Boys’ uniform dress code at Zenith Public School"
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 25vw"
                    />
                  </div>
                  <figcaption className="p-3 text-center text-sm font-medium text-gray-700">Boys’ uniform</figcaption>
                </figure>
                <figure className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5">
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={schoolImageSrc(SCHOOL_IMAGES.girlsDresscode)}
                      alt="Girls’ uniform dress code at Zenith Public School"
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 25vw"
                    />
                  </div>
                  <figcaption className="p-3 text-center text-sm font-medium text-gray-700">Girls’ uniform</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Second campus view — visual break */}
      <section className="relative py-0" aria-label="Campus location highlight">
        <div className="relative h-56 w-full overflow-hidden md:h-72">
          <Image
            src={schoolImageSrc(SCHOOL_IMAGES.schoolFront2)}
            alt="Additional view of Zenith Public School building and entrance"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-zenith-primary/50" aria-hidden />
          <div className="container-custom relative flex h-full items-center justify-center px-4 text-center">
            <p className="max-w-2xl text-lg font-medium text-white drop-shadow md:text-xl">
              Welcoming families on New GT Road, Dehri — near Delhi Bus Stand.
            </p>
          </div>
        </div>
      </section>

      <AchievementsSection />

      {/* Events */}
      <section className="section-padding bg-slate-50" id="events">
        <div className="container-custom">
          <h2 className="heading-lg text-center text-zenith-primary">Events</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-gray-600">
            National and cultural occasions with our students and families.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {EVENTS.map((event) => (
              <span
                key={event}
                className="rounded-full border border-zenith-primary/15 bg-white px-5 py-2.5 text-sm font-medium text-zenith-primary shadow-sm"
              >
                {event}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Admissions Open for 2026 Session"
        subtitle="Join Zenith Public School. Limited seats. Apply now."
        primaryButtonText="Apply Now"
        primaryButtonHref="/admissions"
        secondaryButtonText="Enquire with us"
        secondaryButtonHref="/admissions#enquiry"
      />

      <Gallery preview />

      <section className="section-padding bg-white" aria-labelledby="faq-heading">
        <div className="container-custom">
          <h2 id="faq-heading" className="heading-lg text-center text-zenith-primary">
            Frequently asked questions
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-gray-600">
            Quick answers about Zenith Public School, Dehri.
          </p>
          <dl className="mx-auto mt-10 max-w-3xl space-y-4">
            {FAQ_ITEMS.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-gray-100 bg-slate-50/80 p-6">
                <dt className="font-semibold text-gray-900">{faq.question}</dt>
                <dd className="mt-2 text-gray-600 leading-relaxed">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-slate-50 to-white">
        <div className="container-custom">
          <h2 className="heading-lg text-center text-zenith-primary">Contact us</h2>
          <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-gray-100 bg-white p-8 shadow-xl ring-1 ring-black/5 md:p-10">
            <p className="font-medium text-gray-900">{SITE.address.full}</p>
            <p className="mt-1 text-sm text-gray-600">{SITE.address.landmark}</p>
            <p className="mt-4">
              <a href={`tel:+91${SITE.phone}`} className="text-lg font-semibold text-zenith-primary hover:underline">
                +91 {SITE.phone}
              </a>
            </p>
            <p className="mt-2 text-sm text-gray-600">Working hours: {SITE.workingHours}</p>
            <Link href="/contact" className="btn-primary mt-8">
              Directions &amp; more
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
