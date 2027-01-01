import Link from "next/link";

const milestones = [
  { id: "brand", title: "1. Brand Foundation", status: "Complete", desc: "Name, tagline, philosophy" },
  { id: "formulation", title: "2. Formulation Development", status: "Complete", desc: "Adult & Kids formulas" },
  { id: "legal", title: "3. Legal Setup", status: "In Progress", desc: "Incorporate the business" },
  { id: "financial", title: "4. Financial Foundation", status: "Pending", desc: "Bank account & budget" },
  { id: "ip", title: "5. Protect IP", status: "Pending", desc: "Trademark & NDAs" },
  { id: "lab", title: "6. Lab Partnership", status: "Pending", desc: "Samples & manufacturing" },
  { id: "packaging", title: "7. Packaging Design", status: "Pending", desc: "Tubes, labels, mockups" },
  { id: "funding", title: "8. Funding & Grants", status: "Pending", desc: "Startup capital options" },
  { id: "digital", title: "9. Digital Presence", status: "Pending", desc: "Website & eCommerce" },
  { id: "clinical", title: "10. Clinical Traction", status: "Pending", desc: "Dental office outreach" },
  { id: "marketing", title: "11. Marketing Launch", status: "Pending", desc: "Social & campaigns" },
  { id: "production", title: "12. Production & Launch", status: "Pending", desc: "Full market launch" },
];

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <header className="text-center mb-16">
        <div className="text-5xl font-bold text-[var(--color-fluopro-teal)] tracking-tight">fluopro</div>
        <div className="mt-2 text-2xl text-[var(--color-fluopro-teal-light)]">gentle by design</div>
        <p className="mt-6 text-lg text-[var(--color-fluopro-dark)] max-w-xl mx-auto">
          Interactive chronological guide from brand foundation to product launch.
        </p>
      </header>

      <div className="space-y-4">
        {milestones.map((m) => (
          <Link
            key={m.id}
            href={`/${m.id}`}
            className="block bg-white rounded-2xl p-6 border border-[var(--color-fluopro-teal)]/20 hover:border-[var(--color-fluopro-teal)] hover:shadow-md transition"
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-semibold text-[var(--color-fluopro-dark)]">{m.title}</h2>
                <p className="text-[var(--color-fluopro-teal)] mt-1">{m.desc}</p>
              </div>
              <span className={`text-sm px-3 py-1 rounded-full ${
                m.status === "Complete" ? "bg-green-100 text-green-800" :
                m.status === "In Progress" ? "bg-yellow-100 text-yellow-800" :
                "bg-gray-100 text-gray-600"
              }`}>
                {m.status}
              </span>
            </div>
          </Link>
        ))}
      </div>

      <footer className="mt-16 text-center text-sm text-[var(--color-fluopro-teal)]">
        <p>Proprietary formula details (including specific foaming agents) are omitted for IP protection.</p>
      </footer>
    </main>
  );
}
