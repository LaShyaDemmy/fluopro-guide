import Link from "next/link";

export default function IP() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <Link href="/" className="text-[var(--color-fluopro-teal)] hover:underline">← Back to Timeline</Link>
      <h1 className="text-4xl font-bold mt-6 text-[var(--color-fluopro-teal)]">5. Protect IP</h1>
      <p className="mt-4 text-lg">Status: Pending</p>

      <div className="mt-8 space-y-6 bg-white rounded-2xl p-8 border border-[var(--color-fluopro-teal)]/20">
        <section>
          <h2 className="text-2xl font-semibold">What Needs to Be Completed</h2>
          <ul className="mt-3 list-disc pl-5 space-y-2">
            <li>File trademark for “Fluopro” and logo in Canada (~$330 CAD), then consider U.S.</li>
            <li>Use NDA template with all labs, designers, and partners</li>
            <li>Consider provisional patent if unique formulation aspects warrant it</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">IP Protection Note</h2>
          <p className="mt-3">
            Specific proprietary ingredients and exact formulation ratios are intentionally omitted from this guide for intellectual property protection. Share detailed technical information only under signed NDA.
          </p>
        </section>
      </div>
    </main>
  );
}
