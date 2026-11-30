import React from "react";
import Link from "next/link";
import PracticeAreasSidebar from "@/components/shared/PracticeAreasSidebar";

export default function EstatePlanReviewContent() {
  return (
    <section className="relative w-full py-12 sm:py-16 lg:py-20 bg-white">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Article Content */}
          <article className="lg:col-span-8 text-[#2b2b2b]" data-animate="fade-up">
            {/* Main Title (H1) */}
            <h1 className="font-serif text-[28px] sm:text-[34px] lg:text-[40px] font-normal text-[#091D46] leading-[1.18] mb-6 tracking-tight">
              Review and Updates Existing Plan of Your Estate in Florida
            </h1>

            {/* Gold Divider Accent */}
            <div
              className="w-16 h-1 bg-[#ECAB3C] mb-8"
              data-animate="line-expand"
              style={{ "--line-width": "4rem" } as React.CSSProperties}
            />

            {/* Intro text */}
            <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed mb-5">
              Like any important document, your estate plan needs to be reviewed periodically to make sure it still fits your needs. As your life changes and your family makes new decisions, your documents should be updated accordingly. An old will, trust or power of attorney, as well as outdated beneficiary designations or no will, can cause your loved ones problems during probate or estate settlement.
            </p>

            <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed mb-8">
              At Cynthia I. Waisman, P.A., Attorney Cynthia carefully goes through the estate plan of Florida residents and people moving to Florida from other states. During the examination, we review the current plan, fix expired or unnecessary parts and advise on the changes taking into account your situation in the family, property and the legislation of Florida.
            </p>

            {/* Section: When Should You Review Your Florida Estate Plan? */}
            <h2 className="font-serif text-[22px] sm:text-[28px] font-normal text-[#091D46] leading-snug mb-4 mt-8">
              When Should You Review Your Florida Estate Plan?
            </h2>

            <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed mb-6">
              You should look at your estate plan every three to five years or after major changes to your family, financial or living situation.
            </p>

            {/* Subsections (H3) */}
            <div className="space-y-6 mb-8">
              <div className="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
                <h3 className="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
                  Moving to Florida From Another State
                </h3>
                <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
                  A plan prepared in another state is still valid in Florida, although some provisions may be insufficient to protect Florida estate laws, homestead law and/or document execution laws. Review: A thorough review of your will, trust, powers of attorney and healthcare directives can be used to identify provisions in need of revision.
                </p>
              </div>

              <div className="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
                <h3 className="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
                  Getting Married, Divorced or Remarrying
                </h3>
                <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
                  Revoking a marriage, including divorce, affects inheritance, protections for a surviving spouse and beneficiaries. In Florida, the law also modifies some of the provisions for a surviving ex-spouse in the event of a divorce. This highlights the importance of examining your will, revocable trust, life insurance policy or retirement account beneficiaries after any major marital change.
                </p>
              </div>

              <div className="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
                <h3 className="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
                  Childbirth/Adoption of a Child/Grandchild
                </h3>
                <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
                  Starting a family generally requires updating estate plans, designation of guardians or trustees and changes to instructions regarding inheritance. Estate plan review is necessary so that one can add new family members and address the trusteeship and{" "}
                  <Link
                    href="/guardianship-services/minor-guardianship"
                    className="text-[#0056b3] font-medium hover:text-[#003d80] underline"
                  >
                    guardianship of a child
                  </Link>{" "}
                  or children.
                </p>
              </div>

              <div className="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
                <h3 className="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
                  Death or Incapacity of a Named Trustee
                </h3>
                <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
                  Sometimes, you may have a personal representative, trustee, guardian or healthcare surrogate die, become incapacitated or refuse to act. When that happens, it&apos;s important to examine your documents and name appropriate successor fiduciaries to take over your business.
                </p>
              </div>

              <div className="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
                <h3 className="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
                  Changes in Wealth or Property Ownership
                </h3>
                <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
                  Ownership of Florida property, businesses and money: Buying property in Florida, starting a business or even receiving inheritance money can impact a person&apos;s estate plan. An examination of business interests, assets, fundings of{" "}
                  <Link
                    href="/estate-planning-services/trusts"
                    className="text-[#0056b3] font-medium hover:text-[#003d80] underline"
                  >
                    trusts
                  </Link>{" "}
                  and ownership of property should be made to determine if documents are consistent with the financial circumstances.
                </p>
              </div>

              <div className="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
                <h3 className="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
                  Florida or Federal Tax Law Changes
                </h3>
                <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
                  Changes in estate tax exemptions, gift tax rules and income tax provisions might affect an existing estate plan. Consider reviewing your{" "}
                  <Link
                    href="/estate-planning-services/estate-planning-faq"
                    className="text-[#0056b3] font-medium hover:text-[#003d80] underline"
                  >
                    estate plan
                  </Link>{" "}
                  and discussing the possibility of tax planning changes with appropriate professionals.
                </p>
              </div>
            </div>

            {/* Section: Our Estate Plan Review Process */}
            <h2 className="font-serif text-[22px] sm:text-[28px] font-normal text-[#091D46] leading-snug mb-4 mt-8">
              Our Estate Plan Review Process
            </h2>

            <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed mb-4">
              In the estate plan review, Attorney Cynthia I. Waisman carefully reviews a person&apos;s will,{" "}
              <Link
                href="/estate-planning-services/funding-administration-your-revocable-trust"
                className="text-[#0056b3] font-medium hover:text-[#003d80] underline"
              >
                revocable living trust
              </Link>
              , durable power of attorney and healthcare directives. Titles to property, trust funding and beneficiary designations for life insurance policies and retirement accounts are also reviewed. Changes in a person&apos;s family, financial circumstances and personal desires are noted as well.
            </p>

            <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed mb-8">
              The estate plan must then be modified by either adding a codicil to the current will, amending a trust, creating new powers of attorney or restating the entire estate plan. All of the options will be reviewed and all of the legal documents will be created in accordance with Florida law.
            </p>

            {/* Section: Schedule an Estate Plan Review */}
            <h2 className="font-serif text-[22px] sm:text-[28px] font-normal text-[#091D46] leading-snug mb-4 mt-8">
              Schedule an Estate Plan Review in Tampa or Clearwater
            </h2>

            <p className="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed mb-8">
              Bring your current estate planning documents to your next appointment with Cynthia I. Waisman, P.A. so that they can be reviewed by a lawyer. Call the office with questions or to make arrangements to update your will, trust, designations of beneficiaries or other estate planning documents.
            </p>

            {/* Bottom Callout Box */}
            <div className="mt-10 p-6 sm:p-8 bg-[#FAF7F2] border border-amber-200/90 rounded-none shadow-2xs">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-5 h-[2px] bg-[#ECAB3C]" />
                <span className="text-xs font-bold tracking-widest text-[#091D46] uppercase font-sans">
                  ENSURE PEACE OF MIND
                </span>
              </div>

              <h3 className="font-serif text-[20px] sm:text-[24px] text-[#091D46] font-normal leading-snug mb-3">
                Schedule an Estate Plan Review in Tampa or Clearwater
              </h3>

              <p className="text-sm sm:text-[15px] text-[#4a5568] leading-relaxed mb-6 font-sans">
                Bring your current estate planning documents to your next appointment with Cynthia I. Waisman, P.A. so that they can be reviewed by a lawyer. Call the office with questions or to make arrangements to update your will, trust, designations of beneficiaries or other estate planning documents.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 font-sans">
                <button
                  type="button"
                  data-open-consultation
                  className="bg-[#ECAB3C] hover:bg-[#dca034] text-[#091D46] font-bold text-xs sm:text-[13px] tracking-wider uppercase px-7 py-3.5 rounded-md inline-flex items-center gap-2 shadow-xs transition-all duration-300 cursor-pointer"
                >
                  <span>Request an Estate Plan Review</span>
                  <span>→</span>
                </button>

                <a
                  href="tel:+18132796180"
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#091D46] hover:text-[#ECAB3C] transition-colors py-2"
                >
                  <span>📞 Call: +1 (813) 279 6180</span>
                </a>
              </div>
            </div>
          </article>

          {/* Right Column: Practice Areas Sidebar */}
          <div className="lg:col-span-4 self-start">
            <PracticeAreasSidebar
              currentCategory="estate-planning"
              currentSubItem="Review & Update of Existing Plans"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
