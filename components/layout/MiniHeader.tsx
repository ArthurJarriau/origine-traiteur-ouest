import Link from "next/link";
import { LogoCompact } from "@/components/ui/Logo";

export function MiniHeader() {
  return (
    <header className="flex justify-center border-b border-brown-900/10 bg-cream">
      <div className="flex w-full max-w-[1080px] items-center justify-between px-6 py-5 sm:px-10">
        <LogoCompact />
        <Link
          href="/"
          className="text-[13.5px] font-medium text-brown-400 transition-colors duration-200 hover:text-orange"
        >
          ← Retour à l&apos;accueil
        </Link>
      </div>
    </header>
  );
}
