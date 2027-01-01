import Link from "next/link";

export default function Packaging() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <Link href="/" className="text-[var(--color-fluopro-teal)] hover:underline">← Back to Timeline</Link>
      <h1 className="text-4xl font-bold mt-6 text-[var(--color-fluopro-teal)]">7. Packaging Design</h1>
      <p className="mt-4 text-lg">Status: Pending</p>

      <div className="mt-8 space-y-6 bg-white rounded-2xl p-8 border border-[var(--color-fluopro-teal)]/20">
        <section>
          <h2 className="text-2xl font-semibold">What Needs to Be Completed</h2>
          <ul className="mt-3 list-disc pl-5 space-y-2">
            <li>Confirm tube size (75–100 ml) and soft-touch laminate</li>
            <li>Finalize color-coded caps and minimalist design</li>
            <li>Complete packaging design files for print</li>
            <li>Align with existing product mockups (Spearmint, Mint, Cinnamon, Kids)</li>
            <li>Lock in MOQ with manufacturer</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
