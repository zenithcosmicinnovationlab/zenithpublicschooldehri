import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Mandatory Disclosure",
  description: `Mandatory disclosure - Zenith Public School: Registration ${SITE.registrationNumber}, School Code ${SITE.schoolCode}, ${SITE.trust}.`,
  openGraph: { title: "Mandatory Disclosure | Zenith Public School", description: "Official disclosure information." },
};

const ROWS = [
  { label: "School Name", value: SITE.name },
  { label: "Established", value: String(SITE.established) },
  { label: "Registration Number", value: SITE.registrationNumber },
  { label: "School Code", value: SITE.schoolCode },
  { label: "Trust", value: SITE.trust },
  { label: "Medium", value: SITE.medium.join(" & ") },
  { label: "Classes", value: SITE.classes },
  { label: "Faculty", value: SITE.faculty },
  { label: "Students", value: SITE.students },
  { label: "Address", value: SITE.address.full },
  { label: "Phone", value: `+91 ${SITE.phone}` },
];

export default function MandatoryDisclosurePage() {
  return (
    <>
      <Breadcrumb items={[{ name: "Mandatory Disclosure", url: "/mandatory-disclosure" }]} />
      <div className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h1 className="heading-xl text-zenith-primary">Mandatory Disclosure</h1>
          <p className="mt-4 text-gray-600">
            As per regulatory requirements, the following information is disclosed for Zenith
            Public School.
          </p>
          <div className="mt-10 overflow-hidden rounded-2xl border border-gray-200">
            <table className="w-full text-left">
              <thead className="bg-zenith-primary text-white">
                <tr>
                  <th className="px-6 py-4 font-semibold">Particular</th>
                  <th className="px-6 py-4 font-semibold">Details</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.label} className="border-t border-gray-200 even:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{row.label}</td>
                    <td className="px-6 py-4 text-gray-700">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
