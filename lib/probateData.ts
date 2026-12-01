export interface ProbatePage {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  badge: string;
  content: string;
  absoluteTitle?: boolean;
  breadcrumbLabel?: string;
  sidebarLabel?: string;
  hideDefaultCallout?: boolean;
}

export const probatePages: ProbatePage[] = [
  {
    slug: "will-validation",
    title: "Will Validation & Testament to Florida Probate",
    metaTitle: "Will Validation Florida | Probate Guidance",
    description:
      "Questions about a will's signing, witnesses or validity can delay probate. Get help proving or contesting a Florida will. Call (813) 279-6180.",
    badge: "WILL VALIDATION",
    breadcrumbLabel: "Will Validation",
    sidebarLabel: "Will Validation",
    absoluteTitle: true,
    hideDefaultCallout: true,
    content: `
      <p>When a testator dies with a valid Last Will and Testament, the custodian (the person who has the original Last Will and Testament in his or her possession) must deliver the will to the clerk of the circuit court in the Florida jurisdiction where the estate is located within 10 days of finding out about the testator&apos;s death. Florida Statute § 733.202. A person interested in the estate can then Petition for Probate Administration and the will can be presented to the court.</p>

      <h2>What Makes a Will Valid Under Florida Law?</h2>
      <p>Florida Statute § 732.502 establishes specific signing and witnessing requirements for valid wills. A will generally must meet the following requirements:</p>
      <ol class="list-decimal pl-5 sm:pl-6 space-y-3 my-4">
        <li>The will must be in writing. Oral statements and unwitnessed handwritten wills, also known as holographic wills, do not meet Florida&apos;s standard execution requirements. A handwritten will may still be valid if the testator signs it at the end and two witnesses properly attest to it.</li>
        <li>The testator must sign at the end of the will. The person creating the will must sign at the end of the document. Another person may sign the testator&apos;s name, but only at the testator&apos;s direction and in the testator&apos;s presence.</li>
        <li>Two witnesses must attest to the will. The testator must sign the will or acknowledge a previous signature or another person&apos;s signature in the presence of at least two attesting witnesses. Both witnesses must then sign the will in the presence of the testator and each other.</li>
        <li>The testator must have testamentary capacity. Florida Statute § 732.501 requires the testator to be of sound mind and either at least 18 years old or an emancipated minor. A capacity dispute may examine whether the testator understood the nature and extent of their property, family relationships and the effect of signing the will.</li>
      </ol>
      <p>Florida also recognizes certain wills executed by nonresidents under the laws of another state or country, subject to statutory exclusions for holographic and oral wills.</p>
      <p>Florida law also recognizes electronic wills under §§ 732.521–732.526. Electronic signatures and remote witnessing must follow the statutory requirements. A self-proved electronic will must designate a qualified custodian and remain in the custodian&apos;s care until submission for probate.</p>

      <h2>Self-Proving Affidavits and Proving a Will Without One</h2>
      <p><a href="/estate-planning-services/wills">Florida&apos;s Wills</a>, as many other state&apos;s wills, contain a Self-Proving Affidavit which can be done under Florida Statute § 732.503. The testator admits the will to probate and the witness signs on the will in the presence of an officer empowered to take an oath like a notary public. A self-proved will may admit a will to probate without the witness testimony under § 733.201(1).</p>
      <p>A will, even without a self-proving affidavit, can still be admitted to probate. § 733.201(2) states that &quot;an attesting witness may make an oath or affirmation before a circuit judge, a court commissioner appointed by the circuit judge or the clerk of the circuit court.&quot; Section 733.201(3) allows for an alternative oath to be made by the personal representative nominated in the will or by a person who is not interested in the estate if the attesting witness could not be located, became unable to act after testifying or could not testify in a reasonable time. This person must swear that he or she believes in the will&apos;s authenticity.</p>
      <p>Florida Statute § 733.207 allows an interested party to apply to have a lost or destroyed will admitted to probate. The application must be based on evidence of the complete and accurate contents of the will. Two disinterested witnesses are necessary to attest to the contents if no valid copy of the will exists.</p>
      <p>Witness testimony in writing, proper notice to interested heirs and a petition stating why a lost will should be established are also needed by Florida Probate Rule 5.510. A missing will is presumed to have been intentionally destroyed by the testator if, when last seen, the testator had the will in his or her possession. Evidence must rebut this presumption.</p>

      <h2>Defending Against a Florida Will Contest</h2>
      <p>When other parties, such as a beneficiary under a prior will or another heir who is to be affected by the way the estate is distributed are interested persons, they have standing to contest the will. They may contest the will for lack of mental capacity, improper execution, fraud, duress, mistake or undue influence. Fla. Stat. § 732.5165.</p>
      <p>Under § 733.107, the person presenting the will must first establish prima facie proof of proper execution and attestation. The person challenging the will then bears the burden of establishing the grounds for the objection. Attorney <a href="/attorney/waisman-cynthia-i">Cynthia I. Waisman</a> represents clients in probate disputes, responds to <a href="/probate-administration/will-contests">will contests</a> and presents evidence in support of the decedent&apos;s estate plan.</p>

      <h2>Contact Our Tampa Bay Probate Office</h2>
      <p>Need help with Florida will validation, a probate dispute or <a href="/probate-administration/estate-settlement">estate settlement</a>? Contact Cynthia I. Waisman, P.A. in Tampa or Clearwater to discuss the will, required court filings and available legal options.</p>

      <h2>Speak with an Experienced Florida Probate Attorney</h2>
      <p>Florida probate involves court procedures, statutory deadlines and specific requirements for proving a will. Attorney Cynthia I. Waisman provides attentive legal counsel to <a href="/probate-administration/executor-guidance">personal representatives</a>, beneficiaries and families dealing with estate administration or will disputes.</p>

      <div class="mt-8 flex flex-wrap items-center gap-4 pt-1 font-sans">
        <button type="button" data-open-consultation class="bg-[#ECAB3C] hover:bg-[#dca034] text-[#091D46] font-bold text-xs sm:text-[13px] tracking-wider uppercase px-7 py-3.5 rounded-md inline-flex items-center gap-2 shadow-xs transition-all duration-300 cursor-pointer">Schedule a Consultation</button>
        <a href="tel:+18132796180" class="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#091D46] hover:text-[#ECAB3C] transition-colors py-2" style="text-decoration: none; color: #091D46;">Call: +1 (813) 279-6180</a>
      </div>
    `,
  },
  {
    slug: "trust-administration",
    title: "Trust Administration Guidance for Successor Trustees in Florida",
    metaTitle: "Trust Administration Florida | Trustee Help",
    description:
      "New successor trustees face notices, accountings, debts and distribution deadlines. Get Florida trust administration counsel. Call (813) 279-6180.",
    badge: "TRUST ADMINISTRATION",
    breadcrumbLabel: "Trust Administration",
    sidebarLabel: "Trust Administration",
    absoluteTitle: true,
    hideDefaultCallout: true,
    content: `
      <p>While a <a href="/estate-planning-services/funding-administration-your-revocable-trust">revocable living trust</a> will ensure assets are properly transferred into the trust and are not part of the probate estate, property held outside the trust may necessitate a probate estate case. Following the death of the settlor (creator of the trust), the successor trustee will need to safeguard trust assets, communicate with qualified beneficiaries, pay debts and other expenses of administration, record deeds and distribute property in accordance with the terms of the trust and Florida Trust Code, Chapter 736. If a trustee assumes the role of trustee while the settlor is alive and the trust remains revocable, the trustee&apos;s duties generally are owed only to the settlor while the settlor remains alive, even if the settlor is unable to manage the trust.</p>

      <h2>Key Responsibilities of a Florida Trustee</h2>
      <p>Managing a trust after the settlor&apos;s death involves several steps under Florida law:</p>
      <ul>
        <li>Notice of Trust: Record a Notice of Trust in the public records of the county of the settlor&apos;s domicile on death, in accordance with Florida Statute § 736.05055. This will create a matter of record and serve to identify the trustee, though not act to provide notice to any potential creditors, nor impose a time limitation for creditors&apos; claims.</li>
        <li>Notice to Beneficiaries: Sending written notice to qualified beneficiaries not more than 60 days after acceptance of the trust and at least 60 days after the qualified beneficiaries have knowledge the trust has become irrevocable. It must state the powers of the trustee, the beneficiary&apos;s rights and the right to obtain a copy of the trust agreement pursuant to § 736.0813. Beneficiaries will need this information regarding the fiduciary lawyer-client privilege.</li>
        <li>Finding and Valuing Trust Assets: Finding and preserving trust property such as real estate, bank accounts, investments and <a href="/estate-planning-services/succession-planning">business interests</a>. The trustee is required to separate trust property from personal property and to treat investments prudently.</li>
        <li>Paying Debts and Expenses: Checking unpaid bills, taxes and other costs of the settlor&apos;s estate. A Notice of Trust does not accelerate creditor deadlines. An <a href="/probate-administration">associated probate</a> might be necessary in order to file a Notice to Creditors and provide for a shorter time to make claims in Florida Statutes § 733.2121 and § 733.702.</li>
        <li>Preparing Trust Accountings: Must provide qualified beneficiaries with accountings at least annually, on a change of trustee and at trust termination, unless they have waived this right in writing. An accounting must include information about trust income, payments, account balance, appreciation or depreciation, known debts and trustee fees for § 736.0812 and § 736.08135. A final accounting must provide a <a href="/probate-administration/estate-settlement">settlement plan for the distribution of remaining estate/property</a>.</li>
        <li>Distributing Trust Assets: Distributing property to the beneficiaries as laid out in the trust. The trustee is required to give a neutral treatment of the beneficiaries and to comply with the directives of the trust. Florida Statute § 736.0817 enables the trustee to deduct certain fees, unpaid taxes and other charges before the final distribution.</li>
      </ul>

      <h2>Protecting Trustees from Personal Liability</h2>
      <p>Personal liability if successor trustee does not follow trust terms or duty. We assist trustees with record keeping, delivery of notices, accounting preparation and documentation of payments and distributions.</p>
      <p>Beneficiaries can also be requested to sign releases and receipts after the trustee makes a fair accounting. A trustee cannot withhold a undisputed distribution solely to obtain a release. Florida law also has additional procedures to reduce future claims.</p>
      <p>A sufficient accounting or disclosure together with the notice of limitation period can reduce the claims period for some claims under § 736.1008, while the latest version of the code § 736.10081 allows a final disclosure and subsequent 60-day claim period for a trustee to secure a legal discharge.</p>

      <h2>Speak With an Experienced Florida Trust Attorney</h2>
      <p>Did you just become successor trustee? <a href="/attorney/waisman-cynthia-i">Cynthia I. Waisman, P.A.</a> can advise you on your trustee responsibilities related to trust notices, property, debts, accountings and final distributions, as well as how to terminate the trust. Reach out to our firm today.</p>

      <h2>Legal Help for Florida Trust Administration</h2>
      <p>Trust administration involves legal duties, financial records, beneficiary notices and deadlines. Attorney Cynthia I. Waisman helps successor trustees manage these responsibilities and address problems during trust administration.</p>

      <div class="mt-8 flex flex-wrap items-center gap-4 pt-1 font-sans">
        <button type="button" data-open-consultation class="bg-[#ECAB3C] hover:bg-[#dca034] text-[#091D46] font-bold text-xs sm:text-[13px] tracking-wider uppercase px-7 py-3.5 rounded-md inline-flex items-center gap-2 shadow-xs transition-all duration-300 cursor-pointer">Schedule a Consultation</button>
        <a href="tel:+18132796180" class="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#091D46] hover:text-[#ECAB3C] transition-colors py-2" style="text-decoration: none; color: #091D46;">Call: +1 (813) 279-6180</a>
      </div>
    `,
  },
  {
    slug: "estate-settlement",
    title: "Florida Estate Settlement & Probate Closing",
    metaTitle: "Estate Settlement Tampa | Probate Closing",
    description:
      "Estate debts, creditor claims and final filings can delay probate closing. Get help with Florida estate settlement in Tampa Bay. Call (813) 279-6180.",
    badge: "ESTATE SETTLEMENT",
    breadcrumbLabel: "Estate Settlement",
    sidebarLabel: "Estate Settlement",
    absoluteTitle: true,
    hideDefaultCallout: true,
    content: `
      <p>Following someone&apos;s death, the personal representative (also known as the executor or administrator) settles estate debts and taxes and records and makes final distributions. <a href="/probate-administration/summary-administration">Summary Administration</a>, a shorter court process, may be available for some estates. Under the Florida statute, Summary Administration is generally available if the probate estate has a value of $150,000 or less, after exemption of property or if the decedent died more than two years ago. Will and estate circumstances will influence whether Summary Administration is available. The procedures outlined below are for Formal Administration.</p>

      <h2>Five Steps in Formal Estate Settlement</h2>

      <div class="space-y-6 my-6">
        <div class="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
          <h3 class="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
            Publish Notice to Creditors
          </h3>
          <p class="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
            The <a href="/probate-administration/executor-guidance">personal representative</a> posts a Notice to Creditors in a newspaper in the local community and makes a thorough search for creditors&apos; names and addresses. Notice must be sent to those persons whose names and addresses are known or reasonably ascertainable. When the decedent was age 55 or older, notice must also be sent to the Agency for Health Care Administration of Florida. Creditors usually have three months from the date of first publication or 30 days after receiving notice by personal service to file a claim. (Many claims also are barred after 2 years of death, except for some liens and other claim types.)
          </p>
        </div>

        <div class="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
          <h3 class="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
            Review Claims, Pay Debts and Handle Taxes
          </h3>
          <p class="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
            Debts to creditors are paid by a personal representative after receiving claims and ascertaining their validity according to the statutory order of payment. The personal representative sends written notice of objections within the statutory period which is generally four months from the date of first publication of the notice to creditors or 30 days after the claim is filed or amended, whichever is later. In case of an objection, creditor may have thirty days to file a lawsuit in another court. Also, there are federal estate tax return and a federal income tax return of estate and federal final income tax return for deceased are required to be filed if needed.
          </p>
        </div>

        <div class="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
          <h3 class="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
            Prepare the Final Accounting and Petition for Discharge
          </h3>
          <p class="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
            Final Accounting estate income, disbursements and property in the hands of the personal representative are disclosed in Final Accounting. Filing may be waived in writing when authorized by law. Petition for Discharge, Final Accounting and Plan of Distribution separate plan for distribution of payments to beneficiaries, legal fees and disposition of funds for final expenses Filing is served on interested persons who generally have 30 days after service of the later filing to object.
          </p>
        </div>

        <div class="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
          <h3 class="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
            Distribute Estate Property
          </h3>
          <p class="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
            Once all claims and objections are addressed, the personal representative distributes property according to the will or Florida law. The protected homestead generally does not follow the probate distribution. A person with an interest in the property can request a court Order Determining Homestead Status. Other real estate owned by the estate may transfer with a Personal Representative&apos;s Deed or similar transfer. Funds in bank accounts and personal property go to the individuals who have a legal right to the property.
          </p>
        </div>

        <div class="border-l-3 border-[#ECAB3C] pl-4 sm:pl-5">
          <h3 class="font-serif text-[18px] sm:text-[21px] font-semibold text-[#091D46] leading-snug mb-2">
            Obtain the Order of Discharge
          </h3>
          <p class="text-sm sm:text-base md:text-[16px] text-[#4a5568] leading-relaxed">
            When the estate administration is complete and property is distributed, the court issues an Order of Discharge. This order in most cases releases the personal representative of the estate from any further responsibilities in this case. If estate property is discovered at a later time, the estate may be further administered.
          </p>
        </div>
      </div>

      <h2>Legal Help with Closing a Florida Estate</h2>
      <p>We assist personal representatives process creditor notices, analyze claims, prepare tax returns and accountings, <a href="/probate-administration/transfer-of-assets">transfer estate assets</a> and file final proceedings. We advise each estate is unique in its debts, estate assets and family situations. Unresolved disputes and court calendars may delay the closing date.</p>

      <h2>Speak with a Florida Probate Attorney</h2>
      <p><a href="/attorney/waisman-cynthia-i">Cynthia I. Waisman</a>, P.A. assists personal representatives with estate settlement and probate closing in the Tampa Bay area. The firm&apos;s main office is in Tampa, with consultations in Clearwater and Wesley Chapel available by appointment.</p>

      <div class="mt-8 flex flex-wrap items-center gap-4 pt-1 font-sans">
        <button type="button" data-open-consultation class="bg-[#ECAB3C] hover:bg-[#dca034] text-[#091D46] font-bold text-xs sm:text-[13px] tracking-wider uppercase px-7 py-3.5 rounded-md inline-flex items-center gap-2 shadow-xs transition-all duration-300 cursor-pointer">Schedule a Consultation</button>
        <a href="tel:+18132796180" class="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#091D46] hover:text-[#ECAB3C] transition-colors py-2" style="text-decoration: none; color: #091D46;">Call: +1 (813) 279-6180</a>
      </div>
    `,
  },
  {
    slug: "transfer-of-assets",
    title: "Transfer of Assets & Other Property to Heirs",
    metaTitle: "Probate Asset Transfer Florida | Inherited Property",
    description:
      "Inherited property can face title issues and court filing delays. Get help transferring real estate, accounts and business interests. Call (813) 279-6180.",
    badge: "TRANSFER OF ASSETS",
    breadcrumbLabel: "Transfer of Assets",
    sidebarLabel: "Transfer of Assets",
    absoluteTitle: true,
    hideDefaultCallout: true,
    content: `
      <p>Property passes to heirs and beneficiaries according to Florida law after a person dies. Some property passes directly, but others require orders or documents from the probate court before new owners can sell or refinance property or get insurance coverage. Florida homestead property is treated differently from other real estate. Title to protected homestead passes to the persons who will inherit it when the owner dies. An Order Determining Homestead Status states that the property is protected as a homestead and creates a court record of who owns it. The order does not transfer ownership. Heirs and beneficiaries sign their own deed at sale.</p>

      <h2>Types of Assets Transferred After a Death</h2>
      <p><a href="/attorney/waisman-cynthia-i">Attorney Cynthia I. Waisman</a> can help in the following transfers of property and accounts:</p>
      <ul>
        <li>Florida Real Estate and Homestead Property: Filing a petition for an Order Determining Homestead Status to protect the property from many general creditor claims and to determine ownership in the public records.</li>
        <li>Other Real Estate and Personal Representative&apos;s Deeds: Executing deeds for non-homestead property owned in a probate estate. The court can authorize a sale in some instances when a will does not provide clear authority to do so. Smaller estates may be eligible for <a href="/probate-administration/summary-administration">Summary Administration</a>, which involves a shorter court process. A certified copy of a court order can be used to convey the property without a deed by a personal representative. A Lady Bird Deed or Life Estate Deed can also pass property outside probate, if prepared correctly and prior to the owner&apos;s death.</li>
        <li>Bank and Investment Accounts: Collecting bank accounts and certificates of deposit (CDs) belonging to the estate. Some accounts with Payable on Death (POD) or Transfer on Death (TOD) designations pass directly to named beneficiaries. Other funds go into a regular estate checking account or a court-controlled restricted account. The court must approve withdrawals from a restricted account. Stocks and investments may also go directly to beneficiaries without first selling them for cash.</li>
        <li>Vehicles, Vessels and Mobile Homes: Obtaining the title transferred with FLHSMV or the tax collector. Certain estates may be transferred by a sworn statement without formal probate. During formal probate, the surviving spouse or children can also claim two qualifying vehicles as exempt property, according to Florida law.</li>
        <li>Family-Owned Businesses: Transferring LLC interests, partnership interests and corporate shares which are part of <a href="/estate-planning-services/succession-planning">business succession planning</a>. Each business has its own rules. LLCs use operating agreements, partnerships, follow partnership agreements and corporations follow bylaws and shareholder or buy-sell agreements. The stock of a corporation can be transferred to a family member, but that person does not have a membership interest or voting rights.</li>
      </ul>

      <h2>Preventing Property Title Problems</h2>
      <p>Old court orders, errors on deeds or missing ownership records can slow down the sale of a property or the process of getting a mortgage. We prepare and review probate papers, verify the ownership records required and complete deeds with the appropriate county office. Well-documented ownership records provide clear title and ease the record search for future sale or refinance.</p>

      <h2>Talk With a Florida Probate Attorney</h2>
      <p>Inherited property and estate accounts can involve different transfer rules, court filings and deadlines. Cynthia I. Waisman, P.A. assists personal representatives and families with <a href="/probate-administration">probate administration</a>, real estate deeds and the transfer of inherited assets.</p>
      <p>Based in Tampa, Florida, the firm also serves clients in Clearwater, Wesley Chapel and surrounding communities.</p>

      <div class="mt-8 flex flex-wrap items-center gap-4 pt-1 font-sans">
        <button type="button" data-open-consultation class="bg-[#ECAB3C] hover:bg-[#dca034] text-[#091D46] font-bold text-xs sm:text-[13px] tracking-wider uppercase px-7 py-3.5 rounded-md inline-flex items-center gap-2 shadow-xs transition-all duration-300 cursor-pointer">Schedule a Consultation</button>
        <a href="tel:+18132796180" class="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#091D46] hover:text-[#ECAB3C] transition-colors py-2" style="text-decoration: none; color: #091D46;">Call (813) 279-6180</a>
      </div>
    `,
  },
  {
    slug: "executor-guidance",
    title: "Guidance for Florida Executors & Personal Representatives",
    metaTitle: "Personal Representative Lawyer Tampa | Probate Help",
    description:
      "A named executor must manage filings, creditor claims, estate debts and distributions. Get Tampa probate counsel. Call (813) 279-6180.",
    badge: "EXECUTOR GUIDANCE",
    breadcrumbLabel: "Guidance for Personal Representatives",
    sidebarLabel: "Guidance for Personal Representatives",
    absoluteTitle: true,
    hideDefaultCallout: true,
    content: `
      <p>If someone names you in their will to handle their estate, Florida law calls you a Personal Representative. Many people know this role as an executor. Your job involves more than distributing property to family members. You must follow Florida probate rules, protect estate property, pay valid debts and distribute the remaining assets to the right people.</p>
      <p>Florida Probate Rule 5.030 generally requires personal representatives to have a Florida-licensed attorney. Two exceptions apply: you may represent yourself if you are a Florida-licensed attorney or remain the estate&apos;s only interested person.</p>

      <h2>Who Can Serve as a Florida Personal Representative?</h2>
      <p>Under Florida Statutes §§ 733.302–733.304, a person must meet certain requirements to serve:</p>
      <ul>
        <li>Be at least 18 years old.</li>
        <li>Be mentally and physically able to handle the responsibilities.</li>
        <li>Have no felony conviction.</li>
        <li>Have no conviction for abuse, neglect or exploitation of an elderly person or a disabled adult.</li>
      </ul>
      <p>A Florida resident generally qualifies if they meet the legal requirements above. Someone living outside Florida may also qualify through certain family relationships, including marriage, blood relationships or legal adoption. Eligible relatives include a spouse, child, parent, grandparent, grandchild, sibling, aunt, uncle, niece and nephew. Some spouses and other close relatives of qualifying family members may also serve.</p>

      <h2>Main Duties of a Personal Representative</h2>
      <p>A personal representative handles several stages of probate. Our firm helps clients understand their responsibilities and complete the required steps.</p>
      <ul>
        <li>Filing the Petition for Administration: A person with an interest in the estate may file a petition with the probate court. The person named in the will must complete the required steps before receiving official Letters of Administration. The court issues these letters after approving the appointment. They give the representative legal authority to act for the estate.</li>
        <li>Securing Estate Property: Finding bank accounts, valuable belongings, vehicles and other property. You may need to arrange insurance, protect valuables and maintain estate-owned real estate. Florida gives protected homestead property special treatment, so you should get legal advice before changing locks or taking control of an occupied family home.</li>
        <li>Serving the Notice of Administration: Sending the required notice to the surviving spouse, beneficiaries, certain <a href="/probate-administration/trust-administration">trust beneficiaries</a> and people who may claim exempt property. People served generally have three months to challenge the <a href="/probate-administration/will-validation">will&apos;s validity</a>, the county where the case was filed or the court&apos;s authority to hear the case.</li>
        <li>Notifying Creditors: Publishing a Notice to Creditors in a local newspaper and searching for known creditors. You must also send direct notice to creditors Florida law requires you to contact. Many creditors have three months after the first publication or 30 days after receiving direct notice to file a claim, whichever comes later. A separate two-year limit generally applies to estate claims.</li>
        <li>Preparing the Estate Inventory: Listing estate property and its estimated value at the date of death. Florida Probate Rule 5.340 requires you to file a verified inventory within 60 days after receiving Letters of Administration. You must also send copies to the surviving spouse, heirs in an estate without a will and beneficiaries entitled to receive them.</li>
        <li>Paying Estate Debts and Expenses: Reviewing creditor claims, objecting to improper charges when necessary and paying valid debts and estate expenses in the order required by Florida law. Distributing property too early or paying debts in the wrong order can create personal liability.</li>
        <li>Handling Tax Returns: Arranging the deceased person&apos;s final income tax return and any tax returns required for the estate. You must address outstanding tax payments before distributing the remaining estate property.</li>
        <li>Preparing the Final Accounting and Distributing Assets: Recording money received, bills paid and payments made to beneficiaries. You must prepare the final accounting or <a href="/probate-administration/estate-settlement">estate settlement</a> and petition for discharge with a plan for distributing the remaining property. After completing the required steps, you can ask the court to discharge you from your duties.</li>
      </ul>

      <h2>Reducing the Risk of Personal Liability</h2>
      <p>A personal representative can face personal financial liability for mishandling estate money, ignoring legal duties or making improper payments to beneficiaries or creditors.</p>
      <p><a href="/about/our-team">Our team</a> and <a href="/attorney/waisman-cynthia-i">attorney Cynthia I. Waisman</a> explain your responsibilities, review probate documents and advise you on estate payments and distributions. Careful records and proper legal guidance can reduce the risk of mistakes, family disputes and personal claims during probate.</p>

      <h2>Get Legal Help With Florida Probate Administration</h2>
      <p>Being named an executor can feel overwhelming, especially when you are also dealing with the loss of a family member. Cynthia I. Waisman, P.A. assists personal representatives with probate filings, creditor matters, estate property and final distributions.</p>
      <p>The firm&apos;s main office is in Tampa, Florida, with additional locations in Clearwater and Wesley Chapel available by appointment.</p>

      <div class="mt-8 flex flex-wrap items-center gap-4 pt-1 font-sans">
        <button type="button" data-open-consultation class="bg-[#ECAB3C] hover:bg-[#dca034] text-[#091D46] font-bold text-xs sm:text-[13px] tracking-wider uppercase px-7 py-3.5 rounded-md inline-flex items-center gap-2 shadow-xs transition-all duration-300 cursor-pointer">Schedule a Consultation</button>
        <a href="tel:+18132796180" class="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#091D46] hover:text-[#ECAB3C] transition-colors py-2" style="text-decoration: none; color: #091D46;">Call (813) 279-6180</a>
      </div>
    `,
  },
];

export function getAllProbateSlugs(): string[] {
  return probatePages.map((p) => p.slug);
}

export function getProbatePage(slug: string): ProbatePage | null {
  return probatePages.find((p) => p.slug === slug) || null;
}
