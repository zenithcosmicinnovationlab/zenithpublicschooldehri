import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photo gallery of Zenith Public School Dehri - campus, events, sports, celebrations.",
  openGraph: { title: "Gallery | Zenith Public School", description: "School campus, events, and activities." },
};

export default function GalleryPage() {
  return (
    <>
      <Breadcrumb items={[{ name: "Gallery", url: "/gallery" }]} />
      <div className="section-padding bg-white">
        <div className="container-custom">
          <h1 className="heading-xl text-center text-zenith-primary">Gallery</h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600">
            Glimpses of our school campus, events, sports, and celebrations.
          </p>
        </div>
      </div>
      <Gallery preview={false} />
    </>
  );
}
