import { useState } from 'react';
import { ArrowRight, Calculator, Wallet } from 'lucide-react';

const SAMPLE_PRODUCTS = [
  { id: 'ceramic', name: 'Ceramic Pour-Over Set', basePrice: 1200, category: 'Homeware' },
  { id: 'linen', name: 'Linen Oversized Shirt', basePrice: 1850, category: 'Apparel' },
  { id: 'brass', name: 'Brass Desk Organizer', basePrice: 950, category: 'Workspace' },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Vendor Lists Inventory',
    detail: 'Suppliers upload products in curato-vendor with OpenAI-assisted descriptions and ImageKit media.',
  },
  {
    step: '02',
    title: 'Reseller Sets Markup',
    detail: 'Resellers curate collections in curato-reseller, apply custom margins, and publish a referral link.',
  },
  {
    step: '03',
    title: 'Customer Checks Out',
    detail: 'Buyers shop on user-reseller or curato-ecom with Cashfree payments and Delhivery shipping.',
  },
  {
    step: '04',
    title: 'Instant Wallet Credit',
    detail: 'Socket.io syncs order completion and credits the reseller margin for seamless payout withdrawal.',
  },
];

export default function ResellerCalculator() {
  const [selectedId, setSelectedId] = useState(SAMPLE_PRODUCTS[0].id);
  const [markupPct, setMarkupPct] = useState(25);

  const product = SAMPLE_PRODUCTS.find((p) => p.id === selectedId) || SAMPLE_PRODUCTS[0];
  const resellerMargin = Math.round((product.basePrice * markupPct) / 100);
  const customerPrice = product.basePrice + resellerMargin;

  return (
    <section id="workflow" className="border-b border-[#dcdbd6] bg-[#f1f0ed] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: 4-Step Flywheel */}
          <div className="lg:col-span-6">
            <div className="font-mono text-xs uppercase tracking-wider text-[#5c534d]">
              Social Commerce Flywheel
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#0c0806] sm:text-4xl">
              From vendor catalog to reseller storefront in four steps.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5c534d]">
              Curato turns every creator and curator into a zero-inventory storefront. Vendors
              handle fulfillment while resellers earn transparent margins on every referral order.
            </p>

            <div className="mt-8 divide-y divide-[#dcdbd6] border border-[#dcdbd6] bg-[#fafaf9]">
              {WORKFLOW_STEPS.map((item) => (
                <div key={item.step} className="flex gap-4 p-5">
                  <span className="font-mono text-xs font-medium text-[#5c534d]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#0c0806]">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#5c534d]">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Margin Simulator */}
          <div className="lg:col-span-6">
            <div className="border border-[#dcdbd6] bg-[#fafaf9] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#dcdbd6] pb-4">
                <div className="flex items-center gap-2">
                  <Calculator className="h-4 w-4 text-[#0c0806]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#0c0806]">
                    Reseller Margin Simulator
                  </span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#2c965d]">
                  Live Preview
                </span>
              </div>

              {/* Product Selector */}
              <div className="mt-6">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#5c534d]">
                  1. Select Catalog Item
                </label>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                  {SAMPLE_PRODUCTS.map((item) => {
                    const active = item.id === product.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className={`border p-3 text-left transition-colors ${
                          active
                            ? 'border-[#0c0806] bg-[#0c0806] text-[#fafaf9]'
                            : 'border-[#dcdbd6] bg-[#fafaf9] text-[#0c0806] hover:bg-[#f1f0ed]'
                        }`}
                      >
                        <div className="font-mono text-[10px] uppercase opacity-75">
                          {item.category}
                        </div>
                        <div className="mt-1 text-xs font-medium leading-snug">{item.name}</div>
                        <div className="mt-2 font-mono text-xs">₹{item.basePrice}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Markup Slider */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="markup-range"
                    className="font-mono text-[11px] uppercase tracking-wider text-[#5c534d]"
                  >
                    2. Set Reseller Markup
                  </label>
                  <span className="font-mono text-sm font-semibold text-[#0c0806]">
                    +{markupPct}%
                  </span>
                </div>
                <input
                  id="markup-range"
                  type="range"
                  min={10}
                  max={50}
                  step={5}
                  value={markupPct}
                  onChange={(e) => setMarkupPct(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none border border-[#dcdbd6] bg-[#f1f0ed] accent-[#0c0806]"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[#5c534d]">
                  <span>10%</span>
                  <span>30%</span>
                  <span>50%</span>
                </div>
              </div>

              {/* Breakdown Output */}
              <div className="mt-6 border border-[#dcdbd6] bg-[#f1f0ed] p-5">
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#5c534d]">Vendor Base Price</span>
                    <span className="font-mono text-[#0c0806]">₹{product.basePrice.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[#5c534d]">
                      <Wallet className="h-3.5 w-3.5 text-[#2c965d]" aria-hidden="true" />
                      Your Reseller Profit
                    </span>
                    <span className="font-mono font-semibold text-[#2c965d]">
                      +₹{resellerMargin.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#dcdbd6] pt-3">
                    <span className="font-semibold text-[#0c0806]">Storefront Selling Price</span>
                    <span className="font-mono text-xl font-semibold text-[#0c0806]">
                      ₹{customerPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between text-xs text-[#5c534d]">
                <span>Synced to user-reseller links automatically</span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 font-medium text-[#0c0806] hover:underline"
                >
                  Launch a Storefront
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
