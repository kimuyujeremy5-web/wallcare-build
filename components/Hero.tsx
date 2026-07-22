 export default function Hero() {
  return (
    <section
      className="relative flex min-h-screen items-center justify-center px-6 pt-24 text-white"
      style={{
        backgroundImage: "url('/images/bungalow.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-6xl text-center">
        <p className="mb-4 text-lg font-semibold text-amber-400">
          Ruiru's #1 Rated Contractor • 4.9★ • 153 Reviews
        </p>

        <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
          What You
          <br />
          Visualize,
          <br />
          We Actualize.
        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-lg text-slate-300">
          Full-service building contractors in Ruiru specializing in home
          construction, renovations, interior design, roofing, plumbing,
          electrical, swimming pools and architectural design.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="rounded-lg bg-amber-500 px-8 py-4 font-bold text-black transition duration-300 hover:scale-105 hover:bg-amber-600"
          >
            Get Free Quote
          </a>

          <a
            href="#projects"
            className="rounded-lg border-2 border-white px-8 py-4 font-bold transition duration-300 hover:bg-white hover:text-black"
          >
            View Projects
          </a>
        </div>
      </div>
    </section>
  );
}