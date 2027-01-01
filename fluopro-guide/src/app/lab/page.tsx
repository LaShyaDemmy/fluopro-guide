import Link from "next/link";

export default function Lab() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <Link href="/" className="text-[var(--color-fluopro-teal)] hover:underline">← Back to Timeline</Link>
      <h1 className="text-4xl font-bold mt-6 text-[var(--color-fluopro-teal)]">6. Lab Partnership</h1>
      <p className="mt-4 text-lg">Status: Pending</p>

      <div className="mt-8 space-y-6 bg-white rounded-2xl p-8 border border-[var(--color-fluopro-teal)]/20">
        <section>
          <h2 className="text-2xl font-semibold">What Needs to Be Completed</h2>
          <ul className="mt-3 list-disc pl-5 space-y-2">
            <li>Identify and evaluate cosmetic/dental manufacturers in Canada</li>
            <li>Send high-level lab brief + NDA</li>
            <li>Request quotes for small-batch / low MOQ production (target 5,000–10,000 units)</li>
            <li>Prioritize Adult Classic + Kids Bubblegum SKUs first</li>
            <li>Submit formula for stability and compliance testing</li>
            <li>Confirm NHP application support if needed for fluoride</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Note</h2>
          <p className="mt-3">
            Full proprietary formulation details (including specific foaming agents) remain confidential and are shared only under NDA.
          </p>
        </section>
      </div>
    </main>
  );
}
