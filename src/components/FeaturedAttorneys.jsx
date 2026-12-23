import React from 'react';
import { Gavel, HandHeart, HeartCrack, House, ScrollText, Users } from "lucide-react";
import LineArt from "@/components/LineArt";
import { Link } from 'react-router-dom';

import RppArrow from "@/components/RppArrow";
const TILES = [
  { pill: "Legal Services", title: "Divorce Attorneys", tagline: "Legal Guidance Through Divorce & Property Division", Icon: HeartCrack, href: "/for-divorce-attorneys" },
  { pill: "Legal Services", title: "Elder Law Attorneys", tagline: "Protecting Seniors' Rights & Long-Term Planning", Icon: HandHeart, href: "/for-elder-law-attorneys" },
  { pill: "Legal Services", title: "Family Law Attorneys", tagline: "Compassionate Legal Support for Families in Transition", Icon: Users, href: "/for-family-law-attorneys" },
  { pill: "Legal Services", title: "Probate Attorneys", tagline: "Expert Guidance Through the Probate Process", Icon: Gavel, href: "/for-probate-attorneys" },
  { pill: "Legal Services", title: "Real Estate Attorneys", tagline: "Protecting Your Interests in Every Property Transaction", Icon: House, href: "/real-estate-attorneys" },
  { pill: "Legal Services", title: "Estate Planning Attorneys", tagline: "Planning Today for Peace of Mind Tomorrow", Icon: ScrollText, href: "/for-estate-planning-attorneys" },
];

const FeaturedAttorneys = () => (
  <section className="py-16 lg:py-20 bg-background">
    <div className="container px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="block mb-2 text-[13px] font-bold tracking-[0.18em] uppercase text-gold" style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif" }}>
            Washington State
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy font-sans" style={{ color: "#3f1216" }}>
            Featured Attorneys
          </h2>
        </div>
        <div className="rpp-m2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {TILES.map((s) => (
            <Link
              key={s.title}
              to={s.href}
              aria-label={`${s.title} — ${s.tagline}`}
              className="tile-white group block h-full no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
            >
              <div className="tile-white__inner h-full relative">
                <div className="tile-white__face h-full">
                  <div className="flex h-full flex-col">
                    <div className="relative w-full overflow-hidden bg-transparent flex items-center justify-center" style={{ aspectRatio: "500 / 312" }}>
                      {/* Garnet line art in place of the AI photos (Dec 23, 2026). */}
                      <LineArt Icon={s.Icon} ratio="500 / 312" radius={0} size={0.4} style={{ border: 0, borderBottom: "1px solid #e7e5e4" }} />
                    </div>
                    <div className="rpp-m2-pad relative flex flex-1 flex-col items-center text-center overflow-hidden" style={{ padding: "16px" }}>
                      <span
                        className="block mb-2 text-[11px] font-bold tracking-[0.18em] uppercase"
                        style={{ color: "#1B3A6B", fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif" }}
                      >
                        {s.pill}
                      </span>
                      <h3 className="rpp-m2-title font-serif text-[22px] md:text-[24px] font-semibold text-navy leading-snug mb-3 flex items-start justify-center">
                        {s.title}
                      </h3>
                      <p className="rpp-m2-text text-[14px] leading-relaxed mb-3" style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", color: "#1c1917" }}>
                        {s.tagline}
                      </p>
                      <span className="gold-cta mt-auto">
                        Learn More
                        <RppArrow />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default FeaturedAttorneys;
