import Link from "next/link";

export default function Production() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <Link href="/" className="text-[var(--color-fluopro-teal)] hover:underline">← Back to Timeline</Link>
      <h1 className="text-4xl font-bold mt-6 text-[var(--color-fluopro-teal)]">12. Production & Launch</h1>
      <p className="mt-4 text-lg">Status: Pending</p>

      <div className="mt-8 space-y-6 bg-white rounded-2xl p-8 border border-[var(--color-fluopro-teal)]/20">
        <section>
          <h2 className="text-2xl font-semibold">What Needs to Be Completed</h2>
          <ul className="mt-3 list-disc pl-5 space-y-2">
            <li>Coordinate production run with selected manufacturer</li>
            <li>Finalize fulfillment and shipping plan</li>
            <li>Order sample kits for dental offices</li>
            <li>Launch to market (direct-to-dental + online)</li>
            <li>Track early sales, reorders, and clinician feedback</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
