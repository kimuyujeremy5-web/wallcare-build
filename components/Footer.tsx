export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-12">
      <div className="mx-auto max-w-7xl px-6 grid gap-10 md:grid-cols-3">
        <div>
          <h2 className="text-3xl font-bold text-amber-400">
            WallcareBuild
          </h2>

          <p className="mt-4 text-slate-400">
            What You Visualize, We Actualize.
          </p>

          <p className="mt-6">
            📍 Ruiru, Kiambu
          </p>

          <p>📞 0728 127 290</p>

          <p>✉️ info@wallcarebuild.co.ke</p>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-bold">
            Quick Links
          </h3>

          <ul className="space-y-2 text-slate-400">
            <li><a href="#services">Services</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-bold">
            Business Hours
          </h3>

          <p className="text-slate-400">
            Monday – Sunday
          </p>

          <p className="text-slate-400">
            Open 24 Hours
          </p>
        </div>
      </div>

      <div className="mt-10 border-t border-slate-800 pt-6 text-center text-slate-500">
        © 2026 Wallcare Building Contractors. All Rights Reserved.
      </div>
    </footer>
  );
}