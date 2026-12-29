"use client";

import { useEffect, useState, type FormEvent } from "react";
import { TurnstileWidget } from "@/components/forms/TurnstileWidget";
import { Button } from "@/components/ui/button";
import { apiClient, ApiClientError } from "@/lib/api-client";
import { FALLBACK_DIVISIONS, FALLBACK_PILLARS } from "@/lib/public-data";

export default function RequestProposalPage() {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [corePillarSlug, setCorePillarSlug] = useState(FALLBACK_PILLARS[0]?.slug ?? "");
  const [businessSlug, setBusinessSlug] = useState(FALLBACK_DIVISIONS[0]?.slug ?? "");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const p = params.get("pillar");
    const b = params.get("business");
    if (p && FALLBACK_PILLARS.some((item) => item.slug === p)) {
      setCorePillarSlug(p);
    }
    if (b && FALLBACK_DIVISIONS.some((item) => item.slug === b)) {
      setBusinessSlug(b);
    }
  }, []);
  const [projectType, setProjectType] = useState("");
  const [projectLocation, setProjectLocation] = useState("");
  const [estimatedBudget, setEstimatedBudget] = useState("");
  const [expectedTimeline, setExpectedTimeline] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | undefined>(undefined);

  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await apiClient.post<{ id: string }>("/inquiries", {
        fullName,
        companyName: companyName || undefined,
        email,
        phone,
        corePillarSlug: corePillarSlug || undefined,
        businessSlug: businessSlug || undefined,
        projectType,
        projectLocation,
        estimatedBudget: estimatedBudget || undefined,
        expectedTimeline: expectedTimeline || undefined,
        projectDescription,
        privacyConsent: privacyConsent === true ? true : false,
        ...(turnstileToken ? { turnstileToken } : {}),
      });
      setSubmittedId(res.data.id);
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Unable to submit proposal request. Please verify all required fields."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            Project Consultation
          </p>
          <h1 className="display-hero mt-3">Request a Proposal</h1>
          <p className="mt-4 max-w-2xl text-base text-rds-silver">
            Share your structural steel, warehouse, civil construction, roofing, heavy lifting, or
            Avelora interior design requirements.
          </p>
        </div>
      </section>

      <section className="container-rds py-16">
        {submittedId ? (
          <div className="max-w-2xl border border-emerald-300 bg-emerald-50 p-8">
            <h2 className="font-heading text-2xl font-semibold text-emerald-950">
              Proposal Request Received
            </h2>
            <p className="mt-3 text-sm text-emerald-900">
              Thank you. Your inquiry has been securely logged (Reference: <code>{submittedId}</code>
              ) and routed to the relevant RDS Group engineering or design team.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => void handleSubmit(e)}
            className="max-w-3xl space-y-5 border border-rds-silver/30 bg-white p-8"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1 h-11 w-full border border-rds-silver/50 px-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="companyName" className="block text-xs font-semibold uppercase tracking-wider">
                  Company Name
                </label>
                <input
                  id="companyName"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="mt-1 h-11 w-full border border-rds-silver/50 px-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider">
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 h-11 w-full border border-rds-silver/50 px-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 h-11 w-full border border-rds-silver/50 px-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="pillar" className="block text-xs font-semibold uppercase tracking-wider">
                  Core Pillar
                </label>
                <select
                  id="pillar"
                  value={corePillarSlug}
                  onChange={(e) => setCorePillarSlug(e.target.value)}
                  className="mt-1 h-11 w-full border border-rds-silver/50 bg-white px-3 text-sm"
                >
                  {FALLBACK_PILLARS.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.pillarNumber} · {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="division" className="block text-xs font-semibold uppercase tracking-wider">
                  Business Division
                </label>
                <select
                  id="division"
                  value={businessSlug}
                  onChange={(e) => setBusinessSlug(e.target.value)}
                  className="mt-1 h-11 w-full border border-rds-silver/50 bg-white px-3 text-sm"
                >
                  {FALLBACK_DIVISIONS.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="projectType" className="block text-xs font-semibold uppercase tracking-wider">
                  Project Type *
                </label>
                <input
                  id="projectType"
                  required
                  placeholder="e.g. Warehouse, Factory, Hotel, Interior"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="mt-1 h-11 w-full border border-rds-silver/50 px-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="projectLocation" className="block text-xs font-semibold uppercase tracking-wider">
                  Project Location *
                </label>
                <input
                  id="projectLocation"
                  required
                  placeholder="e.g. Wattala, Colombo, Hambantota"
                  value={projectLocation}
                  onChange={(e) => setProjectLocation(e.target.value)}
                  className="mt-1 h-11 w-full border border-rds-silver/50 px-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="budget" className="block text-xs font-semibold uppercase tracking-wider">
                  Estimated Budget (Optional)
                </label>
                <input
                  id="budget"
                  placeholder="e.g. LKR 25M - 50M"
                  value={estimatedBudget}
                  onChange={(e) => setEstimatedBudget(e.target.value)}
                  className="mt-1 h-11 w-full border border-rds-silver/50 px-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="timeline" className="block text-xs font-semibold uppercase tracking-wider">
                  Expected Timeline (Optional)
                </label>
                <input
                  id="timeline"
                  placeholder="e.g. Q2 2027 / 6 Months"
                  value={expectedTimeline}
                  onChange={(e) => setExpectedTimeline(e.target.value)}
                  className="mt-1 h-11 w-full border border-rds-silver/50 px-3 text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="description" className="block text-xs font-semibold uppercase tracking-wider">
                Project Requirements &amp; Scope *
              </label>
              <textarea
                id="description"
                required
                minLength={15}
                rows={4}
                placeholder="Describe approximate square footage, structural spans, or interior scope..."
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
                className="mt-1 w-full border border-rds-silver/50 p-3 text-sm"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-rds-graphite">
              <input
                type="checkbox"
                required
                checked={privacyConsent}
                onChange={(e) => setPrivacyConsent(e.target.checked)}
                className="mt-0.5"
              />
              <span>
                I consent to RDS Building Constructors (Pvt) Ltd processing my contact and project
                details to respond to this proposal request in accordance with the Privacy Policy.
              </span>
            </label>

            <TurnstileWidget onVerify={setTurnstileToken} />

            {error && (
              <p role="alert" className="border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </p>
            )}

            <Button type="submit" variant="gold" size="lg" disabled={submitting}>
              {submitting ? "Submitting Proposal Request..." : "Submit Proposal Request"}
            </Button>
          </form>
        )}
      </section>
    </div>
  );
}
