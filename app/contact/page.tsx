import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import Breadcrumb from "@/components/Breadcrumb";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact Zenith Public School Dehri - ${SITE.address.full}. Phone: ${SITE.phone}. Working hours ${SITE.workingHours}. Near New Ramdaw Hospital.`,
  openGraph: {
    title: "Contact Us | Zenith Public School",
    description: `Address, phone, WhatsApp, working hours. ${SITE.address.full}`,
  },
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumb items={[{ name: "Contact Us", url: "/contact" }]} />
      <div className="section-padding bg-white">
        <div className="container-custom">
          <h1 className="heading-xl text-zenith-primary">Contact Us</h1>
          <p className="mt-4 max-w-2xl text-gray-600">
            Visit us, call, or send a message. We are happy to help with admissions and enquiries.
          </p>

          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <div className="space-y-8">
              <div>
                <h2 className="font-semibold text-gray-900">Address</h2>
                <p className="mt-2 text-gray-600">{SITE.address.full}</p>
                <p className="mt-1 text-gray-600">{SITE.address.landmark}</p>
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">Phone</h2>
                <a href={`tel:+91${SITE.phone}`} className="mt-2 block text-zenith-primary hover:underline">
                  +91 {SITE.phone}
                </a>
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">WhatsApp</h2>
                <a
                  href={`https://wa.me/91${SITE.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-zenith-primary hover:underline"
                >
                  +91 {SITE.whatsapp}
                </a>
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">Working Hours</h2>
                <p className="mt-2 text-gray-600">{SITE.workingHours}</p>
                <p className="mt-1 text-sm text-gray-500">Summer: {SITE.summerTiming}</p>
                <p className="text-sm text-gray-500">Winter: {SITE.winterTiming}</p>
              </div>
            </div>

            <div className="rounded-2xl bg-gray-50 p-8">
              <h2 className="heading-md text-zenith-primary">Send a Message</h2>
              <ContactForm />
            </div>
          </div>

          <div className="mt-12 aspect-video w-full overflow-hidden rounded-2xl bg-gray-200">
            <iframe
              title="Zenith Public School location on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3598.0!2d84.1822!3d24.9022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDU0JzA4LjAiTiA4NMKwMTAnNTYuMCJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </>
  );
}
