import SeoHead from '../components/seo/SeoHead.jsx';

export default function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms and Conditions';
  const path = isPrivacy ? '/privacy-policy' : '/terms-and-conditions';

  return (
    <>
      <SeoHead
        title={`${title} | RDS Group`}
        description={`${title} governing use of the RDS Group of Companies and Avelora Interior Solutions digital platform.`}
        path={path}
      />

      <section className="page-subhero bg-[#17191D] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#253B55]/35 blur-3xl"
        />
        <div className="container-architectural relative z-10 max-w-4xl space-y-5">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            <span>Legal &amp; Governance</span>
          </div>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
        </div>
      </section>

      <section className="section-spacing bg-white">
        <div className="container-architectural max-w-4xl space-y-6 text-sm leading-relaxed text-[#3E4652]">
          {isPrivacy ? (
            <>
              <p>
                <strong>RDS Building Constructors</strong> and RDS Group of Companies
                respect your privacy and protect all personal and project information submitted
                through this website.
              </p>
              <h2 className="font-heading text-xl font-semibold text-[#17191D]">
                1. Information We Collect
              </h2>
              <p>
                When you submit a quotation or consultation enquiry, we collect your name, company
                name, email address, phone number, country, project location, project description,
                and any architectural or engineering reference files you voluntarily attach.
              </p>
              <h2 className="font-heading text-xl font-semibold text-[#17191D]">
                2. How We Use Information
              </h2>
              <p>
                Submitted information is used solely to review your engineering or interior design
                requirements, prepare quotations, and coordinate follow-up communications with the
                appropriate RDS Group business unit (including Avelora Interior Solutions). We never
                sell or publicly expose client contact records or confidential drawings.
              </p>
              <h2 className="font-heading text-xl font-semibold text-[#17191D]">
                3. Data Security &amp; Contact
              </h2>
              <p>
                We apply encryption in transit (HTTPS), role-based administrative access controls,
                strict file-upload validation, and audit logging. To request correction or removal
                of an enquiry record, email{' '}
                <a href="mailto:rdsconstructionpvt@gmail.com" className="text-[#253B55] underline">
                  rdsconstructionpvt@gmail.com
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                By accessing the RDS Group of Companies corporate website, you agree to these Terms
                and Conditions governing informational content, intellectual property, and project
                enquiries.
              </p>
              <h2 className="font-heading text-xl font-semibold text-[#17191D]">
                1. Informational Accuracy
              </h2>
              <p>
                Project profiles, building areas, and technical capability summaries published on
                this site are presented for general corporate reference. Formal project scopes,
                structural calculations, pricing, and delivery timelines are governed exclusively by
                signed engineering proposals and written contracts.
              </p>
              <h2 className="font-heading text-xl font-semibold text-[#17191D]">
                2. Intellectual Property
              </h2>
              <p>
                All photography, drawings, brand marks, and editorial content relating to RDS Group,
                RDS Building Constructors, RDS Roofing, RDS Heavy Solutions, and Avelora
                Interior Solutions remain the intellectual property of RDS Group and may not be
                reproduced without written consent.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
