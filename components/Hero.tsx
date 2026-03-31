import Image from "next/image";
import Link from "next/link";
import { SCHOOL_IMAGES, schoolImageSrc } from "@/lib/school-images";

const headline = "Zenith Public School – Building Bright Futures Since 2002";
const subtext =
  "A trusted English & Hindi medium school in Dehri, Bihar providing quality education from LKG to Class 8.";

export default function Hero() {
  return (
    <section className="relative min-h-[min(92vh,900px)] overflow-hidden bg-zenith-primary">
      <Image
        src={schoolImageSrc(SCHOOL_IMAGES.schoolFront)}
        alt="Zenith Public School campus front, Dehri on Sone, Bihar"
        fill
        priority
        quality={85}
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Brand gradient mask — stronger than a light tint so the overlay reads clearly; photo still shows through */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-zenith-primary/50 via-zenith-primary/45 to-zenith-primary-dark/75"
        aria-hidden
      />
      <div className="container-custom relative z-10 flex min-h-[min(92vh,900px)] flex-col justify-end px-4 pb-16 pt-32 md:justify-center md:pb-20 md:pt-24">
        <div className="mx-auto max-w-4xl text-center md:text-left lg:mx-0">
          <p className="mb-3 inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1 text-sm font-medium text-amber-200 backdrop-blur-sm">
            CBSE-aligned · English & Hindi medium · Dehri, Bihar
          </p>
          <h1 className="heading-xl max-w-4xl text-balance text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
            {headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.35)] sm:text-xl">
            {subtext}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <Link href="/admissions" className="btn-secondary shadow-xl">
              Apply for Admission
            </Link>
            <Link
              href="/admissions#enquiry"
              className="btn-outline border-white bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-zenith-primary"
            >
              Enquire with us
            </Link>
            <Link
              href="/contact"
              className="btn-outline border-white bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-zenith-primary"
            >
              Contact School
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
