 const services = [
  {
    icon: "🏠",
    title: "Home Construction",
    description: "Complete residential construction from foundation to finish.",
  },
  {
    icon: "🏢",
    title: "Commercial Construction",
    description: "Office buildings, retail spaces and commercial developments.",
  },
  {
    icon: "🎨",
    title: "Interior Design",
    description: "Modern interior designs and quality finishing solutions.",
  },
  {
    icon: "🛠️",
    title: "Renovations",
    description: "Home, office and commercial renovation services.",
  },
  {
    icon: "🏡",
    title: "Roofing",
    description: "Roof installation, repair and maintenance services.",
  },
  {
    icon: "💧",
    title: "Waterproofing",
    description: "Professional waterproofing for roofs, basements and walls.",
  },
  {
    icon: "⚡",
    title: "Electrical Installation",
    description: "Safe and reliable electrical installation and maintenance.",
  },
  {
    icon: "🚰",
    title: "Plumbing",
    description: "Complete plumbing installation and repair services.",
  },
  {
    icon: "🏊",
    title: "Swimming Pools",
    description: "Custom swimming pool design and construction.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-4 text-center text-5xl font-bold text-slate-900">
          Our Services
        </h2>

        <p className="mb-16 text-center text-lg text-slate-600">
          Everything your construction project needs under one roof.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-amber-500 hover:shadow-2xl"
            >
              <div className="mb-6 text-5xl">
                {service.icon}
              </div>

              <h3 className="mb-4 text-2xl font-bold text-slate-900">
                {service.title}
              </h3>

              <p className="text-slate-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}