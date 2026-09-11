import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [activePath, setActivePath] = useState("");

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setActivePath(window.location.pathname);
    }
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    
    // Listen to native popstate (back/forward)
    const handlePopState = () => {
      setActivePath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    
    // Astro triggers this custom event when a SPA navigation completes
    const handleAstroNavigation = () => {
      setActivePath(window.location.pathname);
    };
    document.addEventListener("astro:after-swap", handleAstroNavigation);
    document.addEventListener("astro:page-load", handleAstroNavigation);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("popstate", handlePopState);
      document.removeEventListener("astro:after-swap", handleAstroNavigation);
      document.removeEventListener("astro:page-load", handleAstroNavigation);
    };
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/products", label: "Services" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/50"
          : "bg-white lg:bg-transparent border-b border-slate-200/50 lg:border-transparent"
      }`}
    >
      <div className="container mx-auto flex h-[72px] items-center justify-between px-4 md:px-8 max-w-8xl">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 group flex-shrink-0">
          <img
            src="/nz-logo.png"
            alt="New Zealand Visit Aotearoa"
            className="w-11 h-11 object-contain drop-shadow-sm group-hover:scale-105 transition-transform"
          />
          <div className="leading-tight hidden sm:block">
            <div
              className="font-black text-[#00247D] text-lg leading-none tracking-tight"
              style={{ fontFamily: "Raleway, sans-serif" }}
            >
              NEW ZEALAND
            </div>
            <div className="text-[10px] text-slate-500 font-semibold tracking-widest uppercase">
              Visit Aotearoa
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex flex-1 items-center justify-center gap-2">
          {links.map((link) => {
            const isActive =
              activePath === link.href ||
              (link.href !== "/" && activePath.startsWith(link.href));
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActivePath(link.href)}
                className={`relative px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  isActive
                    ? "text-[#00247D]"
                    : "text-slate-600 hover:text-[#00247D] hover:bg-[#00247D]/5"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
          <a href="/contact">
            <Button className="rounded-full bg-[#CC142B] hover:bg-red-700 text-white font-bold px-7 text-sm h-11 transition-all duration-200 shadow-[0_4px_20px_rgba(204,20,43,0.3)]">
              Explore NZ →
            </Button>
          </a>
        </div>

        {/* Mobile menu & CTA row */}
        <div className="flex lg:hidden items-center gap-3">
          <a href="/contact" className="hidden sm:block">
            <Button className="rounded-full bg-[#CC142B] hover:bg-red-700 text-white font-bold px-5 text-xs h-9">
              Explore →
            </Button>
          </a>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-full bg-slate-100 hover:bg-slate-200 text-[#00247D]"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="flex items-center gap-3 mb-10">
                <img
                  src="/nz-logo.png"
                  alt="NZ Portal"
                  className="w-11 h-11 object-contain"
                />
                <div className="leading-tight">
                  <div
                    className="font-black text-[#00247D] text-lg leading-none"
                    style={{ fontFamily: "Raleway, sans-serif" }}
                  >
                    NEW ZEALAND
                  </div>
                  <div className="text-[10px] text-slate-500 font-semibold tracking-widest uppercase">
                    Visit Aotearoa
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                {links.map((link) => {
                  const isActive =
                    activePath === link.href ||
                    (link.href !== "/" && activePath.startsWith(link.href));
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      className={`block px-4 py-3 rounded-xl text-base font-medium transition-all ${
                        isActive
                          ? "text-[#00247D] bg-blue-50"
                          : "text-slate-700 hover:text-[#00247D] hover:bg-[#00247D]/5"
                      }`}
                      onClick={() => {
                        setActivePath(link.href);
                        setIsOpen(false);
                      }}
                    >
                      {link.label}
                    </a>
                  );
                })}
                <div className="h-px bg-slate-100 my-4" />
                <a href="/contact">
                  <Button className="w-full rounded-full bg-[#00247D] hover:bg-[#CC142B] text-white font-semibold">
                    Explore NZ →
                  </Button>
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
