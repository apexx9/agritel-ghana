import Logo from "@/components/logo";
import MobileMenuButton from "@/components/mobile-menu-button";
import Link from "next/link";
import { RefObject } from "react";

interface NavItem {
  id: number;
  title: string;
  href: string;
}

const Nav: NavItem[] = [
  { id: 1, title: "Home", href: "/" },
  { id: 2, title: "About Us", href: "/about" },
  { id: 3, title: "Our Solution", href: "/#technology" },
  { id: 4, title: "Contact", href: "/#contact" },
];

interface NavbarProps {
  buttonRef: RefObject<HTMLDivElement | null>;
  onToggle: () => void;
  activeHref?: string;
}

const Navbar = ({ buttonRef, onToggle, activeHref }: NavbarProps) => {
  return (
    <header className="flex items-center justify-between px-5 py-2.5 md:px-10 md:py-4 lg:px-16 lg:py-5">
      <Logo />
      <nav className="hidden items-center gap-8 md:flex lg:gap-12">
        {Nav.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            aria-current={item.href === activeHref ? "page" : undefined}
            className={`font-medium text-[14px] transition-colors duration-200 lg:text-[16px] ${
              item.href === activeHref
                ? "rounded-full bg-[#08650B] px-3 py-1 text-white"
                : "text-[#171717] hover:text-[#18AB1D]"
            }`}
          >
            {item.title}
          </Link>
        ))}
      </nav>
      <div className="md:hidden">
        <MobileMenuButton buttonRef={buttonRef} onClick={onToggle} />
      </div>
    </header>
  );
};

export default Navbar;