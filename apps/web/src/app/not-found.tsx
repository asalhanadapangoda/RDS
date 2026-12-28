import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-rds-carbon px-6 text-center text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rds-gold">Error 404</p>
      <h1 className="display-section mt-4 text-white">Page Not Found</h1>
      <p className="mt-4 max-w-md text-sm text-rds-silver">
        The requested page could not be located. Return to RDS Group headquarters or explore our
        engineering capabilities and projects.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/"
          className="inline-flex h-11 items-center bg-rds-gold px-6 text-xs font-semibold uppercase tracking-widest text-rds-carbon transition-colors hover:bg-rds-gold-bright"
        >
          Back to Home
        </Link>
        <Link
          href="/projects"
          className="inline-flex h-11 items-center border border-rds-silver/40 px-6 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:border-rds-gold hover:text-rds-gold"
        >
          View Projects
        </Link>
      </div>
    </section>
  );
}
