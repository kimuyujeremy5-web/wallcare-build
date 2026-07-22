 const testimonials = [
  {
    name: "James M.",
    location: "Ruiru",
    review:
      "Wallcare Building Contractors transformed our home beautifully. The team was professional, reliable and delivered excellent workmanship.",
  },
  {
    name: "Sarah W.",
    location: "Kiambu",
    review:
      "Our renovation was completed on time and within budget. The quality exceeded our expectations.",
  },
  {
    name: "David K.",
    location: "Nairobi",
    review:
      "Excellent communication from start to finish. I highly recommend Wallcare Building Contractors.",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-slate-100 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-4 text-center text-5xl font-bold text-slate-900">
          What Our Clients Say
        </h2>

        <p className="mb-16 text-center text-lg text-slate-600">
          Trusted by homeowners and businesses across Kenya.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-2xl bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="mb-4 text-amber-500 text-2xl">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="mb-6 italic text-slate-600">
                "{testimonial.review}"
              </p>

              <h3 className="text-xl font-bold text-slate-900">
                {testimonial.name}
              </h3>

              <p className="text-slate-500">
                {testimonial.location}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}