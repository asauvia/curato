import { useState } from 'react';
import { ArrowRight, Layers, CheckCircle2 } from 'lucide-react';
import { PREVIEW_TABS, PLATFORM_STATS } from '../data/platformData';

export default function Hero() {
  const [activeTabId, setActiveTabId] = useState(PREVIEW_TABS[0].id);
  const activeTab = PREVIEW_TABS.find((tab) => tab.id === activeTabId) || PREVIEW_TABS[0];

  return (
    <section className="relative border-b border-[#dcdbd6] bg-hairline-grid">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 border border-[#dcdbd6] bg-[#fafaf9] px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#2c965d]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#0c0806]">
                6 Connected Services · 1 Unified API
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-[-0.03em] text-[#0c0806] sm:text-5xl lg:text-[56px] lg:leading-[1.05]">
              Commerce built for storefronts, vendors, and resellers.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5c534d] sm:text-lg">
              Curato is a multi-app commerce platform by ASAUViA. It unifies customer shopping,
              reseller micro-storefronts, vendor fulfillment, and admin operations on a single
              real-time Node.js and MongoDB backbone.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#apps"
                className="inline-flex items-center gap-2 border border-[#0c0806] bg-[#0c0806] px-5 py-3 text-sm font-medium text-[#fafaf9] transition-colors hover:bg-[#231b17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c0806]"
              >
                Explore the Ecosystem
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#workflow"
                className="inline-flex items-center gap-2 border border-[#dcdbd6] bg-[#fafaf9] px-5 py-3 text-sm font-medium text-[#0c0806] transition-colors hover:border-[#0c0806] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c0806]"
              >
                <Layers className="h-4 w-4 text-[#5c534d]" aria-hidden="true" />
                Try Reseller Calculator
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Ecosystem Console */}
          <div className="lg:col-span-6">
            <div className="border border-[#dcdbd6] bg-[#fafaf9]">
              {/* Window Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dcdbd6] bg-[#f1f0ed] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-medium text-[#0c0806]">
                    curato://workspace
                  </span>
                  <span className="border border-[#dcdbd6] bg-[#fafaf9] px-1.5 py-0.5 font-mono text-[10px] text-[#5c534d]">
                    {activeTab.app}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#2c965d]" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-[#5c534d]">Socket.io Synced</span>
                </div>
              </div>

              {/* Role Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Curato application views"
                className="grid grid-cols-4 border-b border-[#dcdbd6] bg-[#fafaf9]"
              >
                {PREVIEW_TABS.map((tab) => {
                  const isActive = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`border-r border-[#dcdbd6] px-3 py-2.5 text-xs font-medium transition-colors last:border-r-0 sm:text-sm ${
                        isActive
                          ? 'bg-[#0c0806] text-[#fafaf9]'
                          : 'bg-[#fafaf9] text-[#5c534d] hover:bg-[#f1f0ed] hover:text-[#0c0806]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Body */}
              <div className="p-5 sm:p-6">
                <p className="text-sm font-medium text-[#0c0806]">{activeTab.headline}</p>

                {/* Metrics Row */}
                <div className="mt-4 grid grid-cols-3 border border-[#dcdbd6] bg-[#f1f0ed]">
                  {activeTab.metrics.map((metric, idx) => (
                    <div
                      key={metric.label}
                      className={`p-3 ${idx < 2 ? 'border-r border-[#dcdbd6]' : ''}`}
                    >
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#5c534d]">
                        {metric.label}
                      </div>
                      <div className="mt-1 text-base font-semibold text-[#0c0806] sm:text-lg">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Live Feed Rows */}
                <div className="mt-4 divide-y divide-[#dcdbd6] border border-[#dcdbd6]">
                  {activeTab.rows.map((row) => (
                    <div
                      key={row.title}
                      className="flex items-center justify-between gap-3 bg-[#fafaf9] px-3.5 py-3"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-[#0c0806]">
                          {row.title}
                        </div>
                        <div className="mt-0.5 truncate font-mono text-xs text-[#5c534d]">
                          {row.meta}
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 border border-[#dcdbd6] bg-[#f1f0ed] px-2 py-0.5 font-mono text-[11px] text-[#0c0806]">
                        <CheckCircle2 className="h-3 w-3 text-[#2c965d]" aria-hidden="true" />
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Platform Stats Strip */}
        <div className="mt-16 grid grid-cols-2 border border-[#dcdbd6] bg-[#fafaf9] lg:grid-cols-4">
          {PLATFORM_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`p-5 sm:p-6 ${
                idx % 2 === 0 ? 'border-r border-[#dcdbd6]' : 'lg:border-r lg:border-[#dcdbd6]'
              } ${idx < 2 ? 'border-b border-[#dcdbd6] lg:border-b-0' : ''} ${
                idx === 3 ? 'lg:border-r-0' : ''
              }`}
            >
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#5c534d]">
                {stat.label}
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-[#0c0806] sm:text-3xl">
                {stat.value}
              </div>
              <p className="mt-1 text-xs text-[#5c534d] sm:text-sm">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
