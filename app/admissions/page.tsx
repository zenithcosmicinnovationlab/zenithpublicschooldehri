import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import AdmissionForm from "@/components/AdmissionForm";

export const metadata: Metadata = {
  title: "Admissions",
  description: `Admission process, age criteria (min 3.5 years), documents required, and scholarships at Zenith Public School Dehri. Apply for ${new Date().getFullYear()} session.`,
  openGraph: { title: "Admissions | Zenith Public School", description: "Admission process and apply online." },
};

const STEPS = [
  "Counselling",
  "Entrance Test",
  "Admission Confirmation",
  "Background Check",
];

const DOCS = [
  "Passport-size photograph",
  "Birth Certificate",
  "Transfer Certificate (if applicable)",
];

export default function AdmissionsPage() {
  return (
    <>
      <Breadcrumb items={[{ name: "Admissions", url: "/admissions" }]} />
      <div className="section-padding bg-white">
        <div className="container-custom max-w-4xl space-y-16">
          <section>
            <h1 className="heading-xl text-zenith-primary">Admissions</h1>
            <p className="mt-6 text-lg text-gray-600">
              Join Zenith Public School for the upcoming session. Follow the process below and
              submit the required documents.
            </p>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Admission Process</h2>
            <ol className="mt-6 list-decimal space-y-4 pl-6">
              {STEPS.map((step) => (
                <li key={step} className="text-gray-700">
                  <strong>{step}</strong>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Age Criteria</h2>
            <p className="mt-4 text-gray-600">
              Minimum age for admission is <strong>3.5 years</strong> as on the date of admission.
            </p>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Documents Required</h2>
            <ul className="mt-6 list-disc space-y-2 pl-6 text-gray-700">
              {DOCS.map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="heading-lg text-zenith-primary">Scholarships</h2>
            <p className="mt-4 text-gray-600">
              Scholarships are available for best performers. Contact the school office for
              eligibility and application details.
            </p>
          </section>

          <section id="enquiry" className="scroll-mt-24 rounded-2xl bg-gray-50 p-8">
            <h2 className="heading-lg text-zenith-primary">Talk to Us</h2>
            <p className="mt-2 text-gray-600">
              Fill the form below and we will get back to you within a day for sure. You can also call or WhatsApp us to get fast reply.
            </p>
            <AdmissionForm />
          </section>
        </div>
      </div>
      <CTA
        title="Need Help with Admission?"
        subtitle="Call or WhatsApp for instant support."
        primaryButtonText="Apply Now"
        primaryButtonHref="/admissions"
      />
    </>
  );
}
