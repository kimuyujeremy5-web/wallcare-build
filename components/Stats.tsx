export default function Stats() {
  const stats = [
    {
      number: "500+",
      label: "Projects Completed",
    },
    {
      number: "153",
      label: "Google Reviews",
    },
    {
      number: "4.9★",
      label: "Average Rating",
    },
    {
      number: "10+",
      label: "Years Experience",
    },
  ];

  return (
    <section className="bg-amber-500 py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 text-center md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <h2 className="text-5xl font-extrabold text-black">
              {stat.number}
            </h2>

            <p className="mt-2 text-lg font-medium text-slate-900">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}