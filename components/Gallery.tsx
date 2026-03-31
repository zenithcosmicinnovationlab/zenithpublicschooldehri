import Image from "next/image";
import Link from "next/link";
import { GALLERY_ALL_ITEMS, GALLERY_PREVIEW_ITEMS, schoolImageSrc } from "@/lib/school-images";

export default function Gallery({ preview = true }: { preview?: boolean }) {
  const items = preview ? GALLERY_PREVIEW_ITEMS : GALLERY_ALL_ITEMS;

  return (
    <section className="section-padding bg-gradient-to-b from-slate-50 to-white" id="gallery">
      <div className="container-custom">
        <h2 className="heading-lg text-center text-zenith-primary">Gallery</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-gray-600">
          Glimpses of our campus, classrooms, faculty, and daily school life.
        </p>
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5">
          {items.map((img) => (
            <figure
              key={img.file}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-zenith-primary/5 shadow-md ring-1 ring-black/5 transition hover:shadow-lg md:rounded-3xl"
            >
              <Image
                src={schoolImageSrc(img.file)}
                alt={img.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 380px"
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12 text-left text-xs font-medium text-white opacity-0 transition group-hover:opacity-100 sm:text-sm">
                {img.alt}
              </figcaption>
            </figure>
          ))}
        </div>
        {preview && (
          <div className="mt-10 text-center">
            <Link href="/gallery" className="btn-primary">
              View Full Gallery
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
