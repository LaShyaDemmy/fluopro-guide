import Link from "next/link";

export default function Funding() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <Link href="/" className="text-[var(--color-fluopro-teal)] hover:underline">← Back to Timeline</Link>
      <h1 className="text-4xl font-bold mt-6 text-[var(--color-fluopro-teal)]">8. Funding & Grants</h1>
      <p className="mt-4 text-lg">Status: Pending</p>

      <div className="mt-8 space-y-6 bg-white rounded-2xl p-8 border border-[var(--color-fluopro-teal)]/20">
        <section>
          <h2 className="text-2xl font-semibold">What Needs to Be Completed</h2>
          <ul className="mt-3 list-disc pl-5 space-y-2">
            <li>Explore Futurpreneur Canada (up to $20K for eligible founders)</li>
            <li>Review BDC startup financing options</li>
            <li>Look into women-led business, product development, and green packaging grants</li>
            <li>Prepare pitch materials using existing investor pitch and business plan</li>
          </ul>
        </section>
        <p className="text-sm mt-4">Estimated early capital need: $10K–$25K (lab, branding, packaging, website, legal).</p>
      </div>
    </main>
  );
}
