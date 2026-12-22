import {
  ShoppingBag,
  Share2,
  Store,
  PackageCheck,
  ShieldCheck,
  Server,
} from 'lucide-react';
import { ECOSYSTEM_APPS } from '../data/platformData';

const APP_ICONS = {
  'curato-ecom': ShoppingBag,
  'curato-reseller': Share2,
  'user-reseller': Store,
  'curato-vendor': PackageCheck,
  'curato-admin': ShieldCheck,
  curato_backend: Server,
};

export default function EcosystemGrid() {
  return (
    <section id="apps" className="border-b border-[#dcdbd6] bg-[#fafaf9] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-wider text-[#5c534d]">
            The Multi-App Ecosystem
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#0c0806] sm:text-4xl">
            Every stakeholder gets a purpose-built application.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5c534d]">
            Instead of forcing customers, resellers, vendors, and admins into one cluttered
            interface, Curato separates each workflow into a dedicated app backed by a single API.
          </p>
        </div>

        <div className="mt-12 grid gap-px border border-[#dcdbd6] bg-[#dcdbd6] md:grid-cols-2 lg:grid-cols-3">
          {ECOSYSTEM_APPS.map((app) => {
            const Icon = APP_ICONS[app.id] || Server;
            return (
              <article
                key={app.id}
                className="flex flex-col justify-between bg-[#fafaf9] p-6 transition-colors hover:bg-[#f1f0ed]/60 sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center border border-[#dcdbd6] bg-[#f1f0ed] text-[#0c0806]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="border border-[#dcdbd6] bg-[#f1f0ed] px-2.5 py-1 font-mono text-[11px] text-[#0c0806]">
                      {app.stack}
                    </span>
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold tracking-tight text-[#0c0806]">
                      {app.name}
                    </h3>
                    <span className="font-mono text-xs text-[#5c534d]">{app.repo}</span>
                  </div>

                  <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#2c965d]">
                    {app.role}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#5c534d]">
                    {app.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[#dcdbd6] pt-4">
                  {app.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-[#0c0806]">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#0c0806]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
