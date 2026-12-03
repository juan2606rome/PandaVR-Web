import Image from "next/image";
import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 rounded-full ${className}`} aria-label="PandaVR, inicio">
      <Image src="/panda.png" alt="" width={32} height={32} className="rounded-lg" priority />
      <span className="font-display text-xl font-semibold tracking-tight">PandaVR</span>
    </Link>
  );
}
