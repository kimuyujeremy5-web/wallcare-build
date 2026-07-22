 import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "Modern Bungalow",
      location: "Ruiru, Kiambu",
      image: "/images/bungalow.jpg",
      category: "Residential",
    },
    {
      title: "Luxury Maisonette",
      location: "Kiambu County",
      image: "/images/maisonette.jpg",
      category: "Residential",
    },
    {
      title: "Commercial Building",
      location: "Nairobi",
      image: "/images/commercial.jpg",
      category: "Commercial",
    },
  ];

  return (
    <section id="projects" className="bg-slate-100 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-4 text-center text-5xl font-bold text-slate-900">
          Featured Projects
        </h2>

        <p className="mb-16 text-center text-lg text-slate-600">
          Explore some of our recent construction projects completed across
          Kenya.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-black">
                  {project.category}
                </span>

                <h3 className="mt-4 text-2xl font-bold text-slate-900">
                  {project.title}
                </h3>

                <p className="mt-2 text-slate-600">
                  📍 {project.location}
                </p>

                <a
                  href="#contact"
                  className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-amber-500 hover:text-black"
                >
                  Request Similar Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}