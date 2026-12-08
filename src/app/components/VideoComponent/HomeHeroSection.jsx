import React from "react";
import { ShieldCheck, LockKeyhole, UsersRound, TimerReset } from "lucide-react";

const TRUST_ITEMS = [
  { icon: ShieldCheck, lines: ["Global", "Standards"] },
  { icon: LockKeyhole, lines: ["Secure &", "Confidential"] },
  { icon: UsersRound, lines: ["Trusted by", "Businesses"] },
  { icon: TimerReset, lines: ["On-Time", "Delivery"] },
];

export default function HomeHeroSection() {
  return (
    <section className="relative w-full min-h-[336px] sm:min-h-[368px] lg:min-h-[400px] overflow-hidden bg-[#111111]">
      <video
        src="/images/finalvideo.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-full min-h-[336px] sm:min-h-[368px] lg:min-h-[400px] flex flex-col justify-center py-8 sm:py-10 lg:py-11">
        <div className="max-w-[760px]">
          <p className="text-white/90 text-[13px] sm:text-[14px] font-medium mb-3 sm:mb-4">
            Proudly supporting businesses across{" "}
            <span className="text-[#FF6A00] font-semibold">globally</span> since 2018
          </p>

          <h1 className="text-white font-bold text-[clamp(14px,5.5vw,18px)] leading-[1.22] tracking-tight sm:text-[31px] sm:leading-[1.12] md:text-[39px] lg:text-[47px]">
            <span className="block whitespace-nowrap">
              Your Modern Accounting,{" "}
              <span className="text-[#FF6A00]">Tax</span>
            </span>
            <span className="block whitespace-nowrap">
              and Virtual{" "}
              <span className="text-[#FF6A00]">Staffing Solutions</span>
            </span>
          </h1>

          <p className="mt-2.5 text-[15px] font-semibold leading-snug text-white sm:mt-4 sm:text-[18px] md:text-[20px] lg:text-[22px]">
            Powered by AI, Delivered by{" "}
            <span className="text-[#FF6A00]">Experts.</span>
          </p>

          <p className="mt-3 max-w-[620px] text-[13px] leading-6 text-white/85 sm:mt-5 sm:text-[15px] sm:leading-7">
            Scale your business with AI-powered workflows, expert professionals, and dedicated
            virtual staffing tailored to your business.
          </p>
        </div>

        <div className="mt-[3px]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
            {TRUST_ITEMS.map(({ icon: IconComponent, lines }, index) => (
              <React.Fragment key={lines.join("-")}>
                <div className="flex items-center gap-2.5 text-[14px] sm:text-[15px]">
                  <div className="h-11 w-11 shrink-0 sm:h-12 sm:w-12 lg:h-[52px] lg:w-[52px] flex items-center justify-center bg-[#FF6A00]/20 backdrop-blur-sm rounded-full border border-[#FF6A00]/30">
                    <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-[#FF6A00]" />
                  </div>
                  <div className="flex flex-col leading-[1.15]">
                    <span className="text-white font-semibold">{lines[0]}</span>
                    <span className="text-white font-semibold">{lines[1]}</span>
                  </div>
                </div>

                {index < TRUST_ITEMS.length - 1 && (
                  <div
                    className="hidden sm:block w-px bg-white/35 mx-1.5 self-center h-11 sm:h-12 lg:h-[52px]"
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
