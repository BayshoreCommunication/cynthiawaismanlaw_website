import React from "react";
import Link from "next/link";
import PracticeAreasSidebar from "@/components/shared/PracticeAreasSidebar";

export default function SuccessionPlanningContent() {
  return (
    <section className="relative w-full py-12 sm:py-16 lg:py-20 bg-white">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Article Content */}
          <article className="lg:col-span-8 text-[#2b2b2b]" data-animate="fade-up">
            {/* Main Title (H1) */}
            <h1 className="font-serif text-[28px] sm:text-[34px] lg:text-[40px] font-normal text-[#091D46] leading-[1.18] mb-6 tracking-tight">
              Business Succession Planning to Protect Your Florida Business &amp; Family Heritage
            </h1>

            {/* Gold Divider Accent */}
            <div
              className="w-16 h-1 bg-[#ECAB3C] mb-8"
              data-animate="line-expand"
              style={{ "--line-width": "4rem" } as React.CSSProperties}
            />

            {/* Intro text */}
            <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed mb-5">
              For most business owners, the business they&apos;ve built is their livelihood, home and savings, as well as years of blood, sweat and tears. Your estate plan should incorporate the business just as it does your home, savings and other assets. Absent a formal succession plan, sudden business management gaps due to illness, incapacity or death can result in chaos.
            </p>

            <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed mb-8">
              Our attorney at Cynthia I. Waisman, P.A., Cynthia I. Waisman develops business succession plans for Florida entrepreneurs, partnerships, limited liability companies, closely held corporations and family businesses. We work with you to establish a legal framework for transferring interest in your business and responsibilities for managing that business, considering your estate plan. Your family and partners will know what to do in hard times.
            </p>

            {/* Section: What Should Your Plan Include */}
            <h2 className="font-serif text-[22px] sm:text-[28px] font-normal text-[#091D46] leading-snug mb-4 mt-8">
              What Should Your Florida Business Succession Plan Include?
            </h2>

            <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed mb-6">
              Your business succession plan needs to include ownership and management, money and your estate planning documents. The specific arrangements will vary depending on your business structure and your long term objectives.
            </p>

            {/* Subsections (H3) */}
            <div className="space-y-6 mb-8">
              <div className="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
                <h3 className="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
                  Buy &amp; Sell Agreements
                </h3>
                <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
                  A buy/sell agreement governs how an ownership interest is transferred when a business owner retires, goes bankrupt, gets a divorce or dies. It determines a selling price or valuation method, states who the buyer will be and how the transaction will be financed. It may use life insurance or disability insurance to finance the sale and to provide the departing owner&apos;s family with cash.
                </p>
              </div>

              <div className="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
                <h3 className="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
                  Future Business Leadership
                </h3>
                <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
                  Specify who will be in charge of everyday operations should ownership be transferred. Will it be a family member, a business partner, a senior executive? Your operating agreement, corporate bylaws or shareholder agreement ought to detail this.
                </p>
              </div>

              <div className="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
                <h3 className="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
                  Revocable and Irrevocable Trusts
                </h3>
                <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
                  <Link
                    href="/estate-planning-services/funding-administration-your-revocable-trust"
                    className="text-[#0056b3] font-medium hover:text-[#003d80] underline"
                  >
                    Revocable living trust
                  </Link>{" "}
                  or irrevocable trust may include eligible business interests, membership interests in LLCs or shares in a corporation. Funding the trust correctly and coordinating with company agreements can ensure that eligible assets avoid probate and have specific terms for future transfers.
                </p>
              </div>

              <div className="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
                <h3 className="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
                  Durable Powers of Attorney for Business Matters
                </h3>
                <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
                  The durable{" "}
                  <Link
                    href="/estate-planning-services/powers-of-attorney"
                    className="text-[#0056b3] font-medium hover:text-[#003d80] underline"
                  >
                    power of attorney
                  </Link>{" "}
                  can appoint a trusted agent to oversee your authorized business and financial affairs if you become unable to do so. Per the power of attorney, the agent may conduct banking transactions, execute specific contracts and pay payroll.
                </p>
              </div>

              <div className="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
                <h3 className="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
                  Business Valuation and Estate Tax Planning
                </h3>
                <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
                  A business valuation provides owners and heirs with a better sense of the company&apos;s true value. Your plan must also consider possible federal estate tax implications and integrate with qualified tax advisors.
                </p>
              </div>
            </div>

            {/* Section: Family Owned Businesses */}
            <h2 className="font-serif text-[22px] sm:text-[28px] font-normal text-[#091D46] leading-snug mb-4 mt-8">
              Keep Family Owned Businesses In The Family
            </h2>

            <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed mb-4">
              The second generation of the family might make tough choices. In a family business some children may take part in the company and run day to day affairs, whereas, others might choose other professions or earn their livelihood in different ways. Equal sharing of ownership might not be fair for each child.
            </p>

            <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed mb-8">
              We customize plans for families to suit their needs. For example, life insurance or cash to spouses. Voting shares and decision making power (management) to your working children and non voting assets and cash to other heirs. Clear cut and simple ownership terms can minimize family disputes and help give everyone a specific part of the business.
            </p>

            {/* Section: Plan Your Business Future */}
            <h2 className="font-serif text-[22px] sm:text-[28px] font-normal text-[#091D46] leading-snug mb-4 mt-8">
              Plan Your Business &amp; Family&apos;s Future With Cynthia I. Waisman, P.A.
            </h2>

            <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed mb-4">
              Your business is the result of years of effort and investment. Once in place, a succession plan can provide your family, your business partners and future managers guidance on what to do when it&apos;s time for the next ownership transfer.
            </p>

            <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed mb-8">
              Set up a private appointment with{" "}
              <Link
                href="/attorney/waisman-cynthia-i"
                className="text-[#0056b3] font-medium hover:text-[#003d80] underline"
              >
                lawyer Cynthia I. Waisman
              </Link>{" "}
              in Tampa or Clearwater to discuss succession planning and estate planning for your business.
            </p>

            {/* Bottom Callout Box */}
            <div className="mt-10 p-6 sm:p-8 bg-[#FAF7F2] border border-amber-200/90 rounded-none shadow-2xs">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-5 h-[2px] bg-[#ECAB3C]" />
                <span className="text-xs font-bold tracking-widest text-[#091D46] uppercase font-sans">
                  PROTECT YOUR BUSINESS FUTURE
                </span>
              </div>

              <h3 className="font-serif text-[20px] sm:text-[24px] text-[#091D46] font-normal leading-snug mb-3">
                Speak With Cynthia I. Waisman, P.A.
              </h3>

              <p className="text-sm sm:text-[15px] text-[#4a5568] leading-relaxed mb-6 font-sans">
                Do not leave the future of your company or your family’s financial security to chance. Schedule a consultation with attorney Cynthia I. Waisman in Tampa or Clearwater today.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 font-sans">
                <button
                  type="button"
                  data-open-consultation
                  className="bg-[#ECAB3C] hover:bg-[#dca034] text-[#091D46] font-bold text-xs sm:text-[13px] tracking-wider uppercase px-7 py-3.5 rounded-md inline-flex items-center gap-2 shadow-xs transition-all duration-300 cursor-pointer"
                >
                  <span>Schedule a Consultation</span>
                  <span>→</span>
                </button>

                <a
                  href="tel:+18132796180"
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#091D46] hover:text-[#ECAB3C] transition-colors py-2"
                >
                  <span>📞 Phone: +1 (813) 279 6180</span>
                </a>
              </div>
            </div>
          </article>

          {/* Right Column: Practice Areas Sidebar */}
          <div className="lg:col-span-4 self-start">
            <PracticeAreasSidebar
              currentCategory="estate-planning"
              currentSubItem="Succession Planning"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
