import Link from "next/link";

export default function Brand() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <Link href="/" className="text-[var(--color-fluopro-teal)] hover:underline">← Back to Timeline</Link>
      <h1 className="text-4xl font-bold mt-6 text-[var(--color-fluopro-teal)]">1. Brand Foundation</h1>
      <p className="mt-4 text-lg">Status: Complete</p>

      <div className="mt-8 space-y-6 bg-white rounded-2xl p-8 border border-[var(--color-fluopro-teal)]/20">
        <section>
          <h2 className="text-2xl font-semibold">Completed</h2>
          <ul className="mt-3 list-disc pl-5 space-y-2">
            <li>Brand name: Fluopro</li>
            <li>Tagline: gentle by design</li>
            <li>Founder philosophy: clinically inspired, SLS-free, hydrating fluoride toothpaste developed by dental hygiene professionals</li>
            <li>Positioning: bridges clinical effectiveness (fluoride + hydroxyapatite) with gentle, clean-label care</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
