import React from "react";
import { MapPin, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-[#00247D] text-white">
      {/* Main footer body */}
      <div className="w-full px-6 md:px-12 lg:px-20 py-14">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/nz-logo.png"
                alt="New Zealand Visit Aotearoa"
                className="w-12 h-12 object-contain bg-white rounded-full shadow-sm border border-slate-100"
              />
              <div className="leading-tight">
                <div
                  className="font-black text-white text-lg leading-none tracking-tight"
                  style={{ fontFamily: "Raleway, sans-serif" }}
                >
                  NEW ZEALAND
                </div>
                <div className="text-[10px] text-white/60 font-semibold tracking-widest uppercase">
                  Visit Aotearoa
                </div>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Your gateway to Aotearoa — an island nation of outstanding natural
              beauty, innovation, and Māori heritage in the South Pacific.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-[11px] font-bold tracking-widest uppercase text-white/50 mb-5">
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="/"
                  className="text-white/80 hover:text-white transition-colors font-medium"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-white/80 hover:text-white transition-colors font-medium"
                >
                  About NZ
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  className="text-white/80 hover:text-white transition-colors font-medium"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-white/80 hover:text-white transition-colors font-medium"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Key Sectors */}
          <div>
            <h3 className="text-[11px] font-bold tracking-widest uppercase text-white/50 mb-5">
              Key Sectors
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="/products"
                  className="text-white/80 hover:text-white transition-colors font-medium"
                >
                  Tourism & Culture
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  className="text-white/80 hover:text-white transition-colors font-medium"
                >
                  Trade & Investment
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  className="text-white/80 hover:text-white transition-colors font-medium"
                >
                  Agriculture & Export
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  className="text-white/80 hover:text-white transition-colors font-medium"
                >
                  Technology & Innovation
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[11px] font-bold tracking-widest uppercase text-white/50 mb-5">
              Headquarters
            </h3>
            <ul className="space-y-4 text-sm text-white/80">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-white/50 shrink-0 mt-0.5" />
                <span>Parliament Buildings, Wellington 6011, New Zealand</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 text-white/50 shrink-0 mt-0.5" />
                <a
                  href="mailto:info@newzealand.govt.nz"
                  className="hover:text-white transition-colors"
                >
                  info@newzealand.govt.nz
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="w-4 h-4 text-white/50 shrink-0 mt-0.5" />
                <span>Mon – Fri, 08:30 – 17:00 NZST</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="w-full border-t border-white/10 px-6 md:px-12 lg:px-20 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} New Zealand Visit Aotearoa.
            Information only, not affiliated with NZ Government.
          </p>
          <p className="text-xs text-white/40">newzealand.portal.nz</p>
        </div>
      </div>
    </footer>
  );
}
