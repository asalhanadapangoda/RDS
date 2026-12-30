import Button from '../components/ui/Button.jsx';
import SeoHead from '../components/seo/SeoHead.jsx';

export default function NotFoundPage() {
  return (
    <section className="bg-architectural-grid section-spacing min-h-[70vh]">
      <SeoHead title="Page Not Found (404)" path="/404" noIndex />
      <div className="container-architectural flex flex-col items-start justify-center py-12">
        <p className="tabular-nums-engineering text-xs font-semibold tracking-[0.2em] text-[var(--brand-highlight-text)] uppercase">
          Error 404
        </p>
        <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-[var(--brand-text-heading)] sm:text-6xl">
          The page you requested could not be located.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--brand-text-body)]">
          The blueprint or route may have moved. Return to the RDS Group homepage or explore our
          verified engineering projects.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button to="/" withArrow>
            Back to Homepage
          </Button>
          <Button to="/projects" variant="outlineLight">
            Explore Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
