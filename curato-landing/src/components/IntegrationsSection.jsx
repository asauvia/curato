import { INTEGRATIONS } from '../data/platformData';
import { Terminal, Lock, Cpu } from 'lucide-react';

export default function IntegrationsSection() {
  return (
    <>
      {/* Integrations Grid */}
      <section id="integrations" className="border-b border-[#dcdbd6] bg-[#fafaf9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-wider text-[#5c534d]">
                Production Integrations
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#0c0806] sm:text-4xl">
                Payments, logistics, AI, and realtime messaging wired in.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#5c534d]">
              Every external service is orchestrated inside <code className="font-mono text-[#0c0806]">curato_backend</code> with environment-isolated credentials.
            </p>
          </div>

          <div className="mt-12 grid gap-px border border-[#dcdbd6] bg-[#dcdbd6] sm:grid-cols-2 lg:grid-cols-4">
            {INTEGRATIONS.map((item) => (
              <div key={item.name} className="bg-[#fafaf9] p-6">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#5c534d]">
                  {item.category}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[#0c0806]">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5c534d]">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture & Deployment Section */}
      <section id="architecture" className="border-b border-[#dcdbd6] bg-[#fafaf9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="font-mono text-xs uppercase tracking-wider text-[#5c534d]">
                Monorepo Architecture
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#0c0806] sm:text-4xl">
                Engineered for clean deploys and zero lock-in.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5c534d]">
                Run the full stack locally or deploy to your VPS with included Nginx, PM2, and
                build automation scripts.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <Terminal className="mt-0.5 h-5 w-5 shrink-0 text-[#0c0806]" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0c0806]">PM2 & Nginx Ready</h3>
                    <p className="text-sm text-[#5c534d]">
                      Production configs in <code className="font-mono text-xs">curato_backend/deploy/</code> for instant VPS provisioning.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#0c0806]" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0c0806]">Environment Isolation</h3>
                    <p className="text-sm text-[#5c534d]">
                      Zero hardcoded secrets—credentials load from <code className="font-mono text-xs">.env</code> and Dart defines.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Cpu className="mt-0.5 h-5 w-5 shrink-0 text-[#0c0806]" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0c0806]">Shared Data Contracts</h3>
                    <p className="text-sm text-[#5c534d]">
                      Single MongoDB cluster and Socket.io event bus keep all 5 client apps in sync.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-[#dcdbd6] bg-[#0c0806] p-6 font-mono text-xs leading-relaxed text-[#fafaf9] sm:p-8 sm:text-sm">
                <div className="flex items-center justify-between border-b border-[#5c534d]/40 pb-3 text-[#dcdbd6]">
                  <span>curato-github/</span>
                  <span className="text-[#2c965d]">● monorepo layout</span>
                </div>
                <pre className="mt-4 overflow-x-auto text-[#fafaf9]/90">
{`├── curato-ecom/        # Customer storefront (Flutter)
├── curato-admin/       # Admin console (Flutter)
├── curato-vendor/      # Vendor portal (Flutter)
├── curato-reseller/    # Reseller panel (React + Vite)
├── user-reseller/      # Reseller storefronts (React + Vite)
├── curato-landing/     # Brand landing page (React + Tailwind)
└── curato_backend/     # REST API, Socket.io & MongoDB
    └── deploy/         # Nginx, PM2 & VPS install scripts`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
