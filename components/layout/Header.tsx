import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { SmoothAnchor } from "@/components/layout/SmoothAnchor";

const navLinks = [
  { label: "Accueil", href: "/" },
  { label: "Notre histoire", href: "#histoire" },
  { label: "Le brasero", href: "#brasero" },
  { label: "Nos formules", href: "#formules" },
  { label: "Événements", href: "#evenements" },
  { label: "Galerie", href: "#galerie" },
];

export function Header() {
  return (
    <>
      <header className="flex justify-center border-b border-brown-900/10 bg-cream">
        <div className="flex w-full max-w-[1240px] items-center justify-between gap-3 px-6 py-[18px] sm:py-[22px] sm:px-10">
          <Logo />
          <nav className="hidden items-center gap-[30px] text-sm text-brown-600 lg:flex">
            {navLinks.map((link) =>
              link.href.startsWith("#") ? (
                <SmoothAnchor
                  key={link.label}
                  href={link.href}
                  className="group relative pb-[3px]"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-orange transition-all duration-200 group-hover:w-full" />
                </SmoothAnchor>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group relative pb-[3px]"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-orange transition-all duration-200 group-hover:w-full" />
                </Link>
              )
            )}
          </nav>
          <Link
            href="/devis"
            className="flex-none rounded-[2px] bg-orange px-3 py-2.5 text-[12px] font-semibold tracking-[0.03em] whitespace-nowrap text-white transition-colors duration-200 hover:bg-orange-hover sm:px-[22px] sm:py-3 sm:text-[13px]"
          >
            <span className="lg:hidden">Devis</span>
            <span className="hidden lg:inline">Demander un devis</span>
          </Link>
        </div>
      </header>
    </>
  );
}
