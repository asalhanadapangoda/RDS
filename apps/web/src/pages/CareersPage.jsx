import { Briefcase, HardHat, Layers, Wrench } from 'lucide-react';
import SeoHead from '../components/seo/SeoHead.jsx';
import Button from '../components/ui/Button.jsx';

const TRACKS = [
  {
    icon: HardHat,
    title: 'Structural & Civil Engineering',
    description:
      'Structural design engineers, site project engineers, quantity surveyors, and CAD / Tekla / shop-drawing specialists.',
  },
  {
    icon: Wrench,
    title: 'Thalagala Workshop Fabrication',
    description:
      'Certified MIG/arc welders, structural steel fitters, fabricators, QA inspectors, and industrial coating technicians.',
  },
  {
    icon: Briefcase,
    title: 'Heavy Erection & Site Operations',
    description:
      'Rigging supervisors, crane operators, steel erection crews, and HSE site safety officers.',
  },
  {
    icon: Layers,
    title: 'Avelora Interior Architecture',
    description:
      'Interior designers, 3D visualization artists, bespoke furniture craftspeople, and fit-out project coordinators.',
  },
];

export default function CareersPage() {
  return (
    <>
      <SeoHead
        title="Careers | RDS Group of Companies"
        description="Build your engineering, steel fabrication, site operations, or interior architecture career with RDS Group in Sri Lanka."
        path="/careers"
      />

      <section className="page-subhero bg-[#17191D] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#253B55]/35 blur-3xl"
        />
        <div className="container-architectural relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            <span>Careers at RDS Group</span>
          </div>
          <h1 className="max-w-3xl font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Build Complex Structures With People Who Care About Craft.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#A7ADB4] sm:text-lg">
            We welcome applications from engineers, workshop specialists, project managers, and
            interior designers committed to quality, safety, and timely delivery.
          </p>
        </div>
      </section>

      <section className="section-spacing bg-white">
        <div className="container-architectural space-y-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <div key={track.title} className="border border-[#DDDBD4] bg-[#F4F3EF] p-8">
                  <Icon className="h-6 w-6 text-[#253B55]" />
                  <h2 className="mt-4 font-heading text-xl font-semibold text-[#17191D]">
                    {track.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#3E4652]">{track.description}</p>
                </div>
              );
            })}
          </div>

          <div className="border border-[#253B55] bg-[#253B55] p-8 text-white sm:p-10">
            <h2 className="font-heading text-2xl font-semibold text-white">
              Submit Your Curriculum Vitae
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#D8E1EC]">
              Send your CV and area of expertise to{' '}
              <a href="mailto:rdsconstructionpvt@gmail.com" className="font-semibold text-[#D4AF37] underline">
                rdsconstructionpvt@gmail.com
              </a>{' '}
              (or{' '}
              <a href="mailto:rdsyashodha@gmail.com" className="font-semibold text-[#D4AF37] underline">
                rdsyashodha@gmail.com
              </a>{' '}
              for Avelora Interior Solutions), or reach us via our enquiry portal.
            </p>
            <div className="mt-6">
              <Button to="/contact" variant="gold" withArrow>
                Contact Recruitment Desk
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
