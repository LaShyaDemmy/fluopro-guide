import Link from "next/link";

export default function Legal() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <Link href="/" className="text-[var(--color-fluopro-teal)] hover:underline">← Back to Timeline</Link>
      <h1 className="text-4xl font-bold mt-6 text-[var(--color-fluopro-teal)]">3. Legal Setup</h1>
      <p className="mt-4 text-lg">Status: In Progress</p>

      <div className="mt-8 space-y-6 bg-white rounded-2xl p-8 border border-[var(--color-fluopro-teal)]/20">
        <section>
          <h2 className="text-2xl font-semibold">What Needs to Be Completed</h2>
          <ul className="mt-3 list-disc pl-5 space-y-2">
            <li>Incorporate Fluopro (Federal or Ontario Corporation) via Ownr.ca or Ontario Business Registry</li>
            <li>Protects personal liability and builds credibility with labs, banks, and partners</li>
            <li>Required before opening a business bank account or applying for most funding</li>
            <li>Obtain business number and set up accounting basics</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Recommended Next Steps</h2>
          <ul className="mt-3 list-disc pl-5 space-y-2">
            <li>Complete incorporation documents</li>
            <li>Register for GST/HST if applicable</li>
            <li>Prepare NDA template for future lab and partner discussions</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
