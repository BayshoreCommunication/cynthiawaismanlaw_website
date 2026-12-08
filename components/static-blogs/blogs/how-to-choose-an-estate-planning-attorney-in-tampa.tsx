import React from "react";
import Image from "next/image";
import Link from "next/link";
import { staticBlogPosts } from "@/lib/staticBlogMeta";

const faqs =
  staticBlogPosts.find(
    (p) => p.slug === "how-to-choose-an-estate-planning-attorney-in-tampa"
  )?.faqs ?? [];

const keyPoints = [
  "Check the lawyer’s license and 10-year discipline history on The Florida Bar website.",
  "Ask who records the deed and retitles accounts after you sign.",
  "Test every candidate with one Florida homestead question about your own house.",
  "Meet the person who drafts, not a stand-in.",
  "Get fees, funding work and 3rd-party costs in writing.",
  "Prefer a firm that also handles probate and trust administration.",
];

const estatePlanStats = [
  {
    number: "01",
    value: "24%",
    label: "of American adults have a will",
    source: "Caring.com 2025 study, via AARP",
  },
  {
    number: "02",
    value: "23%",
    label: "of will holders never revisit the document",
    source: "Caring.com 2025 study, via AARP",
  },
  {
    number: "03",
    value: "$15M",
    label: "federal estate tax exclusion per person in 2026",
    source: "Internal Revenue Service",
  },
  {
    number: "04",
    value: "1,000+",
    label: "trusts personally prepared by attorney Waisman",
    source: "Cynthia I. Waisman, P.A.",
  },
];

const scorecardRows = [
  {
    check: "1 Bar record",
    ask: "May I see your Florida Bar profile?",
    strong: "Here is my bar number. My discipline history is public.",
    weak: "Don’t worry about that, we are award winning.",
  },
  {
    check: "2 Funding",
    ask: "Who prepares and records my deed?",
    strong: "We do, and we track each account until it is retitled.",
    weak: "Here are the instructions. Call if you get stuck.",
  },
  {
    check: "3 Homestead",
    ask: "Can I leave my house to my child by will?",
    strong: "Depends. Who is on the deed and who is in your household?",
    weak: "Sure, we will put it in the will.",
  },
  {
    check: "4 Drafting",
    ask: "Who writes my documents?",
    strong: "I do, and I run the signing myself.",
    weak: "Our document team handles that.",
  },
  {
    check: "5 Fees",
    ask: "What does the quote cover?",
    strong: "Documents, deed work, and a list of third party costs.",
    weak: "Pay now and we will sort out the rest.",
  },
  {
    check: "6 Back end",
    ask: "What happens at review time, and after I am gone?",
    strong:
      "We review after life changes and we handle probate and trust administration.",
    weak: "You are all set for good.",
  },
];

const externalLinkClass =
  "text-[#0056b3] underline decoration-[#0056b3]/50 underline-offset-3 hover:text-[#091D46] hover:decoration-[#091D46] transition-colors font-medium";

const internalLinkClass =
  "text-[#091D46] underline decoration-[#ECAB3C] underline-offset-4 hover:text-[#c9962b] transition-colors font-semibold";

export default function HowToChooseAnEstatePlanningAttorneyInTampaBlog() {
  return (
    <div className="font-sans text-[15px] sm:text-[16px] text-[#374151] leading-[1.8] space-y-6">
      {/* Executive Summary Callout */}
      <div className="bg-[#eaf2f5] border-l-[4.5px] border-[#1f7a8c] rounded-r-xl px-5 py-4 sm:px-6 sm:py-5">
        <p className="text-justify font-semibold text-[#12304a] text-[15px] sm:text-[16px] leading-[1.7] m-0">
          Hire a Tampa estate planning attorney who passes six tests. A clean
          Florida Bar record, a plan to fund your trust after signing, a sharp
          answer on Florida homestead, personal drafting, a written fee scope,
          and a track record on the probate side.
        </p>
      </div>

      {/* Key Points */}
      <section aria-labelledby="key-points-heading" className="pt-1">
        <h2
          id="key-points-heading"
          className="font-serif text-[22px] sm:text-[26px] font-semibold text-[#12304a] tracking-wide uppercase mb-4 leading-snug"
        >
          KEY POINTS
        </h2>
        <ul className="list-disc pl-5 sm:pl-6 space-y-2.5 text-[#374151]">
          {keyPoints.map((point) => (
            <li key={point} className="text-justify leading-[1.75]">
              {point}
            </li>
          ))}
        </ul>
      </section>

      <p className="text-justify leading-[1.8]">
        Estate planning ads in Tampa all sound the same. Nobody has ever
        advertised as indifferent, so the adjectives sort no one. Which lawyer
        behaviors you can review, with this guide providing 6 checks ranked by
        how well they protect your finances. Run them on every firm you
        interview, ours included. We would rather you test us than take our
        word.
      </p>

      {/* Statistics Section */}
      <section aria-labelledby="americans-estate-plan-heading" className="pt-2">
        <h2
          id="americans-estate-plan-heading"
          className="font-serif text-[23px] sm:text-[28px] font-normal text-[#091D46] leading-[1.25] mb-4"
        >
          How many Americans really finish an estate plan?
        </h2>
        <p className="text-justify leading-[1.8] mb-5">
          The figures here come from the 2025 Caring.com study as reported by{" "}
          <a
            href="https://www.aarp.org/money/retirement/how-to-write-wills-estate-plans"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className={externalLinkClass}
          >
            AARP
          </a>
          , plus the IRS and our own files.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 my-6">
          {estatePlanStats.map((stat) => (
            <div
              key={stat.number}
              className="bg-[#f4efe6] border-t-[3px] border-[#c9962b] rounded-b-lg p-4 flex flex-col justify-between shadow-2xs"
            >
              <div>
                <p className="text-xs font-bold tracking-widest text-[#c9962b] mb-1">
                  {stat.number}
                </p>
                <p className="font-serif text-[26px] sm:text-[28px] font-bold text-[#12304a] leading-tight mb-2">
                  {stat.value}
                </p>
                <p className="text-justify text-[13.5px] text-[#22313f] leading-snug mb-3">
                  {stat.label}
                </p>
              </div>
              <p className="text-[11.5px] italic text-[#5b6776] leading-snug m-0">
                {stat.source}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Check 1 */}
      <section aria-labelledby="check-1-heading" className="pt-2 space-y-4">
        <h2
          id="check-1-heading"
          className="font-serif text-[23px] sm:text-[28px] font-normal text-[#091D46] leading-[1.25]"
        >
          Check 1: Is your lawyer in good standing with The Florida Bar?
        </h2>
        <p className="text-justify leading-[1.8]">
          The Bar itself tells the public to run this lookup, and its{" "}
          <a
            href="https://www.floridabar.org/public/consumer/pamphlet018/"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className={externalLinkClass}
          >
            consumer pamphlet on finding a lawyer
          </a>{" "}
          explains what board certification demands, which is 5 years of
          practice, a written exam and peer review. Only certified lawyers may
          use words like specialist or expert in Florida advertising, so a
          website that leans on them should come with a certificate.
          Certification is a strong signal and an uncommon one. Plenty of
          seasoned Tampa lawyers never apply, so treat it as a bonus rather than
          a gate.
        </p>
        <p className="text-justify leading-[1.8]">
          Run the lookup on us too.{" "}
          <a
            href="https://www.yelp.com/biz/cynthia-i-waisman-p-a-tampa-2"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className={externalLinkClass}
          >
            Attorney Cynthia I. Waisman
          </a>{" "}
          earned her J.D. from The John Marshall Law School in 1997, was
          admitted in Illinois in 1998 and in Florida in 1999, and belongs to
          the Real Property, Probate and Trust Law Section of The Florida Bar.
          In 2021 she served as president of the 13th Judicial Circuit Grievance
          Committee 13 C, the panel that reviews complaints about other lawyers.
        </p>
      </section>

      {/* Check 2 */}
      <section aria-labelledby="check-2-heading" className="pt-2 space-y-4">
        <h2
          id="check-2-heading"
          className="font-serif text-[23px] sm:text-[28px] font-normal text-[#091D46] leading-[1.25]"
        >
          Check 2: Are you buying documents or a working plan?
        </h2>
        <p className="text-justify leading-[1.8]">
          Signing day feels like the end. It’s closer to a handoff. A revocable
          living trust owns nothing it was never given, so the Tampa bungalow
          needs a deed recorded with the Hillsborough County Clerk, the
          brokerage account needs retitling, and the IRA stays in your name
          while its beneficiary form decides who inherits. Miss a step and the
          asset wanders into probate anyway, the very detour the trust was meant
          to prevent.
        </p>
        <p className="text-justify leading-[1.8]">
          So the question is who prepares the deed? Who confirms each
          institution finished the retitling? Who updates the list when you buy
          a condo on Clearwater Beach? A{" "}
          <Link
            href="/wills-and-trusts-lawyer-tampa"
            className={internalLinkClass}
          >
            will and trust lawyer in Tampa
          </Link>{" "}
          who treats funding as your homework has sold you the binder and kept
          the labor. Cynthia I. Waisman, P.A. handles the deeds, account
          instructions, business assignments and beneficiary reviews all in the
          same office that drafted the trust and maintains the plan in relation
          to your property via an asset checklist for the duration of the plan.
        </p>

        {/* Attorney Pull Quote */}
        <blockquote className="bg-[#f4efe6] border-l-4 border-[#c9962b] rounded-r-xl px-5 py-4 sm:px-6 sm:py-5 my-6">
          <p className="text-justify font-serif italic text-[16px] sm:text-[17.5px] text-[#12304a] leading-[1.7] mb-2.5">
            “A signed trust is the starting line. The deeds, the account titles
            and the beneficiary forms are the race, and I stay for all of it.”
          </p>
          <footer className="text-justify text-sm text-[#374151] not-italic">
            <strong className="font-semibold text-[#12304a]">
              Cynthia I. Waisman
            </strong>
            , Attorney, Cynthia I. Waisman, P.A.
          </footer>
        </blockquote>
      </section>

      {/* Check 3 */}
      <section aria-labelledby="check-3-heading" className="pt-2 space-y-4">
        <h2
          id="check-3-heading"
          className="font-serif text-[23px] sm:text-[28px] font-normal text-[#091D46] leading-[1.25]"
        >
          Check 3: Can the lawyer pass the Florida homestead test?
        </h2>
        <p className="text-justify leading-[1.8]">
          The Florida Constitution and{" "}
          <a
            href="https://www.flsenate.gov/Laws/Statutes/2024/0732.4015"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className={externalLinkClass}
          >
            Fla. Stat. 732.4015
          </a>{" "}
          bar an owner from devising homestead when a spouse or minor child
          survives, with one exception that lets the owner devise it to a spouse
          when no minor child exists. A gift made through a trust counts as a
          devise too.
        </p>
        <p className="text-justify leading-[1.8]">
          A good answer sounds like a string of questions. Who is on the deed,
          who is in your household, whether a spouse waived homestead rights in
          writing, and whether a Lady Bird deed fits better than a will. That
          intake is routine for a{" "}
          <Link
            href="/estate-planning-attorney-tampa"
            className={internalLinkClass}
          >
            Tampa estate planning attorney
          </Link>{" "}
          and invisible to a form.
        </p>
        <p className="text-justify leading-[1.8]">
          Notice what the lawyer leads with, too.{" "}
          <a
            href="https://www.irs.gov/businesses/small-businesses-self-employed/whats-new-estate-and-gift-tax"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className={externalLinkClass}
          >
            The IRS
          </a>{" "}
          sets the federal estate tax exclusion at $15,000,000 per person for
          deaths in 2026, and Florida adds no estate or inheritance tax of its
          own. For most Hillsborough County households, the live risks are
          homestead, probate and incapacity.
        </p>

        {/* Chart 1: Federal estate tax exclusion */}
        <figure className="my-6 bg-white border border-gray-200 rounded-xl p-3 sm:p-4 shadow-2xs">
          <div className="relative w-full overflow-hidden rounded-lg">
            <Image
              src="/images/static-blogs/federal-estate-tax-exclusion-by-year.png"
              alt="Vertical bar chart of the federal estate tax basic exclusion amount per person from 2020 at 11.58 million dollars to 2026 at 15 million dollars."
              title="Federal estate tax exclusion by year"
              width={1680}
              height={780}
              sizes="(max-width: 1024px) 100vw, 840px"
              className="w-full h-auto object-contain"
            />
          </div>
          <figcaption className="text-justify text-xs sm:text-[13px] italic text-[#5b6776] mt-3 leading-relaxed">
            Source IRS, What’s New, Estate and Gift Tax. Amounts apply to the
            year of death.
          </figcaption>
        </figure>
      </section>

      {/* Check 4 */}
      <section aria-labelledby="check-4-heading" className="pt-2 space-y-4">
        <h2
          id="check-4-heading"
          className="font-serif text-[23px] sm:text-[28px] font-normal text-[#091D46] leading-[1.25]"
        >
          Check 4: The Lawyer You Meet Should Draft and Supervise Your Signing
        </h2>
        <p className="text-justify leading-[1.8]">
          Homestead knowledge only helps if the person who owns it sits at your
          table. Florida is exacting about execution. A will needs the
          testator’s signature and two witnesses signing in each other’s
          presence, and a self-proving affidavit before a notary spares those
          witnesses a trip to court later under Fla. Stat. 732.502 and 732.503.
        </p>
        <p className="text-justify leading-[1.8]">
          Skip a formality and a court may refuse to honor the document.{" "}
          <a
            href="https://www.aarp.org/money/retirement/how-to-write-wills-estate-plans"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className={externalLinkClass}
          >
            AARP’s reporting on the Caring.com study
          </a>{" "}
          makes the same point about online document sites, which can fall short
          on state-specific rules. Suppose all four checks come back strong. One
          conversation remains, and it is the one that usually ends the
          shopping.
        </p>
      </section>

      {/* Check 5 */}
      <section aria-labelledby="check-5-heading" className="pt-2 space-y-4">
        <h2
          id="check-5-heading"
          className="font-serif text-[23px] sm:text-[28px] font-normal text-[#091D46] leading-[1.25]"
        >
          Check 5: Flat Fee Quotes Should Include Deed Recording and Funding
          Work
        </h2>
        <p className="text-justify leading-[1.8]">
          Florida sets no statewide attorney fee for a will or trust, so quotes
          will differ, and they should. What matters is what the number buys. A
          bargain price that leaves the deed for later is a down payment dressed
          as a price.
        </p>
        <p className="text-justify leading-[1.8]">
          Ask which documents are included, whether deed preparation and account
          retitling are included, and what the clerk’s recording fee and other
          3rd-party costs add on top. Cynthia I. Waisman, P.A. quotes its fee
          after reviewing your family and assets, keeps recording charges
          separate and labeled, offers payment plans and accepts ARAG legal
          insurance.
        </p>
      </section>

      {/* Check 6 */}
      <section aria-labelledby="check-6-heading" className="pt-2 space-y-4">
        <h2
          id="check-6-heading"
          className="font-serif text-[23px] sm:text-[28px] font-normal text-[#091D46] leading-[1.25]"
        >
          Check 6: Has the lawyer ever stood on the other side of a plan?
        </h2>
        <p className="text-justify leading-[1.8]">
          Plans get judged after death, in a Hillsborough County courtroom or at
          a clerk’s window, by people who never met you. Four Florida clocks
          start then. The holder of the original will has 10 days to deposit it
          with the clerk under Fla. Stat. 732.901. Objections to the will or the
          personal representative are due within three months after service of
          the notice of administration under Fla. Stat. 733.212. Creditors get
          three months from first publication of the notice, with a hard two
          year stop under Fla. Stat. 733.702 and 733.710. And a surviving spouse
          must elect the 30 percent elective share by the earlier of six months
          after service of the notice or two years after death, as{" "}
          <a
            href="https://www.flsenate.gov/Laws/Statutes/2024/732.2135"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className={externalLinkClass}
          >
            Fla. Stat. 732.2135
          </a>{" "}
          provides.
        </p>

        {/* Chart 2: Florida probate clocks */}
        <figure className="my-6 bg-white border border-gray-200 rounded-xl p-3 sm:p-4 shadow-2xs">
          <div className="relative w-full overflow-hidden rounded-lg">
            <Image
              src="/images/static-blogs/florida-probate-clocks.png"
              alt="Horizontal range chart showing the shortest and longest Florida probate deadlines, from 10 days to deposit a will up to two years for creditor claims and the spousal elective share."
              title="Florida probate clocks"
              width={1680}
              height={840}
              sizes="(max-width: 1024px) 100vw, 840px"
              className="w-full h-auto object-contain"
            />
          </div>
          <figcaption className="text-justify text-xs sm:text-[13px] italic text-[#5b6776] mt-3 leading-relaxed">
            Source Florida Statutes 732.901, 733.212, 733.702, 733.710 and
            732.2135.
          </figcaption>
        </figure>

        <p className="text-justify leading-[1.8]">
          A{" "}
          <Link href="/probate-lawyer-tampa" className={internalLinkClass}>
            Tampa probate lawyer
          </Link>{" "}
          who has run those clocks drafts differently. The personal
          representative named is someone Florida law will let serve. The
          original will sits somewhere findable, and not in a closet that floods
          when a hurricane pushes surge up the bay, because the clerk wants the
          original and a damp photocopy is a poor substitute.
        </p>
        <p className="text-justify leading-[1.8]">
          Plans also age, and almost nobody checks. Ask for a review rhythm.
          Cynthia I. Waisman, P.A. suggests a look every three to five years,
          plus a review after marriage, divorce, a new child, a move or a major
          purchase, and its blog explains{" "}
          <Link
            href="/blog/which-life-changes-may-require-estate-plan-changes"
            className={internalLinkClass}
          >
            which life changes call for an update
          </Link>
          .
        </p>
        <p className="text-justify leading-[1.8]">
          Here is the whole interview on one page.
        </p>

        {/* Scorecard Subheading & Responsive Table */}
        <h3 className="font-serif text-[20px] sm:text-[22px] font-semibold text-[#091D46] pt-2 mb-4 leading-snug">
          Carry this scorecard into any Tampa office
        </h3>

        {/* Mobile Stacked Scorecard Cards */}
        <div className="md:hidden space-y-3.5 my-4">
          {scorecardRows.map((row) => (
            <div
              key={row.check}
              className="border border-[#b9cad6] rounded-xl overflow-hidden bg-white shadow-2xs"
            >
              <div className="bg-[#12304a] px-4 py-2.5">
                <span className="font-semibold text-sm text-white">
                  {row.check}
                </span>
              </div>
              <div className="p-4 space-y-3 text-sm">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5b6776] mb-1">
                    Ask this
                  </span>
                  <p className="text-justify text-[#12304a] font-medium leading-relaxed m-0">
                    {row.ask}
                  </p>
                </div>
                <div className="bg-[#f4efe6] rounded-lg p-3">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#12304a] mb-1">
                    A strong answer sounds like
                  </span>
                  <p className="text-justify text-[#22313f] leading-relaxed m-0">
                    {row.strong}
                  </p>
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-red-700 mb-1">
                    A weak answer sounds like
                  </span>
                  <p className="text-justify text-[#5b6776] leading-relaxed m-0">
                    {row.weak}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Scorecard Table */}
        <div
          tabIndex={0}
          role="region"
          aria-label="Tampa estate planning attorney interview scorecard"
          className="hidden md:block overflow-x-auto border border-[#b9cad6] rounded-xl bg-white shadow-2xs my-5 focus:outline-none focus:ring-2 focus:ring-[#ECAB3C]"
        >
          <table className="w-full border-collapse text-[14.5px]">
            <thead>
              <tr className="bg-[#12304a] text-white">
                <th className="py-3.5 px-4 text-left font-semibold w-[16%]">
                  Check
                </th>
                <th className="py-3.5 px-4 text-left font-semibold w-[24%]">
                  Ask this
                </th>
                <th className="py-3.5 px-4 text-left font-semibold w-[30%]">
                  A strong answer sounds like
                </th>
                <th className="py-3.5 px-4 text-left font-semibold w-[30%]">
                  A weak answer sounds like
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#b9cad6]">
              {scorecardRows.map((row, idx) => (
                <tr
                  key={row.check}
                  className={idx % 2 === 1 ? "bg-[#f4efe6]" : "bg-white"}
                >
                  <td className="py-3.5 px-4 align-top font-semibold text-[#12304a]">
                    {row.check}
                  </td>
                  <td className="py-3.5 px-4 align-top text-justify text-[#22313f] leading-relaxed">
                    {row.ask}
                  </td>
                  <td className="py-3.5 px-4 align-top text-justify text-[#12304a] leading-relaxed">
                    {row.strong}
                  </td>
                  <td className="py-3.5 px-4 align-top text-justify text-[#4a5568] leading-relaxed">
                    {row.weak}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 25 Years Section */}
      <section aria-labelledby="tampa-bay-firm-heading" className="pt-2 space-y-4">
        <h2
          id="tampa-bay-firm-heading"
          className="font-serif text-[23px] sm:text-[28px] font-normal text-[#091D46] leading-[1.25]"
        >
          25 Years of Personal Drafting and Funding in Tampa Bay
        </h2>
        <p className="text-justify font-semibold text-[#12304a] leading-[1.8]">
          Cynthia I. Waisman, P.A. is a boutique Tampa firm where attorney
          Cynthia Waisman drafts, funds and reviews your plan herself, backed by
          more than 25 years of practice and more than 1,000 trusts prepared.
        </p>
        <p className="text-justify leading-[1.8]">
          We built the firm to pass the six checks. The attorney you meet is the
          attorney who drafts. Funding is part of the job. Blended families,
          children with special needs, business owners and new arrivals from
          other states all get plans written around their facts instead of a
          form. Clients rate the firm 5.0 across 180 Google reviews, and one
          reviewer praised Cynthia for explaining everything in simple terms.
        </p>
        <p className="text-justify leading-[1.8]">
          The Tampa office sits at 5406 Hoover Blvd., Ste. 11, with meetings
          also available by appointment in Clearwater and Wesley Chapel. We
          serve families from South Tampa, Hyde Park and Davis Islands to
          Carrollwood, Westchase and New Tampa, and we offer payment plans and
          translation services.
        </p>
      </section>

      {/* Free Consultation Dark Navy CTA Box */}
      <div className="bg-[#12304a] text-white rounded-xl p-6 sm:p-8 my-8 shadow-md">
        <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#ECAB3C] mb-2">
          FREE CONSULTATION
        </p>
        <p className="font-serif text-[22px] sm:text-[26px] font-semibold text-white leading-snug mb-3">
          Run the 6 checks on us.
        </p>
        <p className="text-justify text-sm sm:text-[15.5px] text-blue-100/90 leading-relaxed mb-5">
          Sit down with attorney Cynthia I. Waisman, ask the hard questions from
          the scorecard, and decide with the facts in hand.
        </p>
        <div className="mb-5">
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#c9962b] hover:bg-[#ECAB3C] text-[#091D46] font-bold text-xs sm:text-[13px] tracking-wider uppercase px-6 py-3.5 rounded-md shadow-xs transition-all"
          >
            <span>Book your consultation</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <p className="text-sm sm:text-[15px] text-white/95 leading-relaxed mb-2">
          Call{" "}
          <a
            href="tel:+18132796180"
            className="font-semibold text-[#ECAB3C] hover:underline"
          >
            (813) 279-6180
          </a>{" "}
          or email{" "}
          <a
            href="mailto:cynthia@cynthiawaismanlaw.com"
            className="font-semibold text-[#ECAB3C] hover:underline break-all sm:break-normal"
          >
            cynthia@cynthiawaismanlaw.com
          </a>
        </p>
        <p className="text-xs sm:text-[13.5px] text-blue-100/80 leading-relaxed m-0">
          Tampa, Clearwater and Wesley Chapel. Monday through Friday, 9 AM to 5
          PM, by appointment.
        </p>
      </div>

      {/* FAQ Section */}
      <section aria-labelledby="faq-heading" className="pt-2 space-y-5">
        <h2
          id="faq-heading"
          className="font-serif text-[23px] sm:text-[28px] font-normal text-[#091D46] leading-[1.25]"
        >
          FAQ
        </h2>
        <div className="space-y-5">
          {faqs.map((faq) => (
            <div key={faq.question} className="space-y-2">
              <h3 className="font-serif text-[19px] sm:text-[21px] font-semibold text-[#091D46] leading-snug">
                {faq.question}
              </h3>
              <p className="text-justify leading-[1.8] m-0">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Legal Disclaimer */}
      <p className="text-justify italic text-xs sm:text-[13.5px] text-[#5b6776] leading-relaxed pt-5 mt-6 border-t border-[#b9cad6]">
        This article offers general information about Florida estate planning
        and is not legal advice. Reading it does not create an attorney client
        relationship. Laws change, so confirm current rules with a licensed
        Florida attorney.
      </p>
    </div>
  );
}
