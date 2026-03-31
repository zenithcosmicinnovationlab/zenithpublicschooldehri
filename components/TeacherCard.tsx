import Image from "next/image";

interface TeacherCardProps {
  name: string;
  subject: string;
  qualification: string;
  image?: string;
}

function getAvatarUrl(name: string) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=160&background=1E3A8A&color=fff`;
}

export default function TeacherCard({
  name,
  subject,
  qualification,
  image,
}: TeacherCardProps) {
  const imgSrc = image || getAvatarUrl(name);
  return (
    <article className="card overflow-hidden text-center">
      <div className="relative mx-auto aspect-square w-40 overflow-hidden rounded-full bg-gray-200">
        <Image
          src={imgSrc}
          alt={name}
          width={160}
          height={160}
          className="object-cover"
        />
      </div>
      <h3 className="mt-4 font-semibold text-gray-900">{name}</h3>
      <p className="text-zenith-primary">{subject}</p>
      <p className="mt-1 text-sm text-gray-600">{qualification}</p>
    </article>
  );
}
