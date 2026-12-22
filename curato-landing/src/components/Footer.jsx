export default function Footer() {
  return (
    <footer className="bg-[#fafaf9] py-12">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center border border-[#0c0806] bg-[#0c0806] font-mono text-[10px] font-medium text-[#fafaf9]">
              C
            </span>
            <span className="text-sm font-semibold text-[#0c0806]">Curato</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#5c534d]">
              by ASAUViA
            </span>
          </div>
          <p className="mt-2 text-xs text-[#5c534d]">
            Multi-app commerce platform uniting storefronts, vendors, resellers, and operations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#5c534d]">
          <a href="#apps" className="hover:text-[#0c0806]">
            Ecosystem
          </a>
          <a href="#workflow" className="hover:text-[#0c0806]">
            Reseller Flow
          </a>
          <a href="#integrations" className="hover:text-[#0c0806]">
            Integrations
          </a>
          <a href="mailto:support@asauvia.com" className="font-mono text-[#0c0806] hover:underline">
            support@asauvia.com
          </a>
        </div>
      </div>
    </footer>
  );
}
