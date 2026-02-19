import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "HOME", href: "/" },
  { label: "SERVICES", href: "/services" },
  { label: "PORTFOLIO", href: "/projects" },
  { label: "DEVELOPERS", href: "/developers" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

const Header = () => {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show/hide navbar based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false); // Scrolling down
      } else {
        setIsVisible(true); // Scrolling up
      }

      setScrolled(currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check initial state
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      {/* Floating Pill Navbar - Desktop */}
      <header
        className={cn(
          "fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-700 ease-out hidden lg:block",
          scrolled ? "top-4" : "top-6",
          isVisible ? "translate-y-0 opacity-100" : "-translate-y-32 opacity-0"
        )}
      >
        <nav
          className={cn(
            "relative px-2 py-2 rounded-full",
            "backdrop-blur-xl bg-black/70 border border-white/10",
            "transition-all duration-500 ease-out",
            scrolled && "bg-black/85 border-white/15"
          )}
        >
          <div className="flex items-center">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center pl-4 pr-3 transition-all duration-300 hover:opacity-90"
              aria-label="Home"
            >
              <span className="text-[13px] font-semibold tracking-[0.2em] uppercase text-white">
                CORE3
              </span>
            </Link>

            <div className="h-4 w-px bg-white/20 mx-1" />

            {/* Navigation Links */}
            <div className="flex items-center">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className={cn(
                      "relative px-3.5 py-2 rounded-full text-[11px] font-medium tracking-[0.18em] uppercase transition-all duration-200",
                      "text-white/60 hover:text-white",
                      isActive && "text-white bg-white/10"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* CTA - minimal pill */}
            <div className="pl-2 pr-2.5 ml-0.5">
              <Link
                to="/contact"
                className={cn(
                  "inline-flex items-center rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.15em] uppercase",
                  "bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200"
                )}
              >
                Let's Talk
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Header */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 lg:hidden transition-all duration-500 w-full max-w-[100vw]",
          isVisible ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <nav
          className={cn(
            "relative px-4 sm:px-6 py-3.5 sm:py-4 backdrop-blur-xl transition-all duration-500 w-full min-w-0",
            scrolled || mobileMenuOpen
              ? "bg-black/80 border-b border-white/10"
              : "bg-transparent border-b border-transparent"
          )}
        >
          <div className="flex items-center justify-between min-w-0">
            <Link
              to="/"
              className="flex items-center transition-all duration-300 hover:opacity-90"
              aria-label="Home"
            >
              <span className="text-[13px] sm:text-sm font-semibold tracking-[0.2em] uppercase text-white">
                CORE3
              </span>
            </Link>

            <button
              className="text-white/70 hover:text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" strokeWidth={1.5} />
              ) : (
                <Menu className="w-6 h-6" strokeWidth={1.5} />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="mt-6 pb-4 border-t border-white/10 pt-4 animate-fade-in-down">
              <nav className="flex flex-col gap-2">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => {
                        // Close mobile menu
                        setMobileMenuOpen(false);
                        // Scroll to top smoothly
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={cn(
                        "block px-5 py-3.5 text-sm font-medium tracking-[0.18em] uppercase transition-all duration-200 rounded-lg",
                        "text-white/70 hover:text-white hover:bg-white/5",
                        isActive && "text-white bg-white/10"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          )}
        </nav>
      </header>
    </>
  );
};

export default Header;
