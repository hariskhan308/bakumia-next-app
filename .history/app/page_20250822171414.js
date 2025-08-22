import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex items-center justify-center">
      <Image
        src="/logo.png"
        alt="Next.js logo"
        width={180}
        height={38}
        priority
      />
    </div>
  );
}
