import Link from "next/link";

export default function Formulation() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <Link href="/" className="text-[var(--color-fluopro-teal)] hover:underline">← Back to Timeline</Link>
      <h1 className="text-4xl font-bold mt-6 text-[var(--color-fluopro-teal)]">2. Formulation Development</h1>
      <p className="mt-4 text-lg">Status: Complete</p>

      <div className="mt-8 space-y-6 bg-white rounded-2xl p-8 border border-[var(--color-fluopro-teal)]/20">
        <section>
          <h2 className="text-2xl font-semibold">Goals Achieved</h2>
          <ul className="mt-3 list-disc pl-5 space-y-2">
            <li>Adult formula: 1450 ppm Sodium Fluoride + Nano-Hydroxyapatite</li>
            <li>Kids formula: 1000 ppm Sodium Fluoride + Nano-Hydroxyapatite</li>
            <li>SLS-free, hydrating (Glycerin, Xylitol, Aloe Vera)</li>
            <li>Adult flavors: Mild Mint, Cinnamon, Spearmint</li>
            <li>Kids flavors: Bubblegum & Pineapple</li>
            <li>No parabens, artificial dyes, or animal-derived ingredients</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">Note on Proprietary Ingredients</h2>
          <p className="mt-3">
            Specific details of the gentle foaming system and exact proprietary blend percentages are hidden for intellectual property protection. The formulation prioritizes clinical effectiveness with cavity protection, remineralization, and oral comfort.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">Next Actions</h2>
          <ul className="mt-3 list-disc pl-5 space-y-2">
            <li>Share high-level lab brief (without proprietary ratios) with potential manufacturers</li>
            <li>Prepare NDA before detailed discussions</li>
            <li>Request stability and compliance testing quotes</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
