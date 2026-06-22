import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Brand({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group flex items-center", className)} aria-label="LIVIVA Advisory Group">
      <span className="flex items-center rounded-lg bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-black/5">
        <Image
          src="/liviva/brand/liviva-logo.png"
          alt="LIVIVA Advisory Group"
          width={132}
          height={55}
          priority
          className="h-7 w-auto"
        />
      </span>
    </Link>
  );
}
