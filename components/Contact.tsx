 export default function Contact() {
  return (
    <section id="contact" className="bg-slate-900 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-4 text-center text-5xl font-bold">
          Request a Free Quote
        </h2>

        <p className="mb-12 text-center text-slate-300">
          Tell us about your project and we'll get back to you as soon as possible.
        </p>

        <div className="grid gap-12 md:grid-cols-2">

          {/* Contact Information */}
          <div>
            <h3 className="mb-6 text-3xl font-bold text-amber-400">
              Contact Information
            </h3>

            <div className="space-y-5 text-lg">
              <p>
                📍 <strong>Location:</strong> Ruiru, Kiambu, Kenya
              </p>

              <p>
                📞 <strong>Phone:</strong> 0728 127 290
              </p>

              <p>
                ✉️ <strong>Email:</strong> info@wallcarebuild.co.ke
              </p>

              <p>
                🕒 <strong>Business Hours:</strong> Open 24 Hours
              </p>

              <p>
                🏗️ Building quality homes, commercial buildings,
                renovations, waterproofing, roofing, plumbing,
                electrical installations and more.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-5 rounded-2xl bg-slate-800 p-8 shadow-2xl">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 p-4 text-white outline-none focus:border-amber-500"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 p-4 text-white outline-none focus:border-amber-500"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 p-4 text-white outline-none focus:border-amber-500"
            />

            <textarea
              rows={6}
              placeholder="Tell us about your project..."
              className="w-full rounded-lg border border-slate-700 bg-slate-900 p-4 text-white outline-none focus:border-amber-500"
            ></textarea>

            <button
              type="submit"
              className="w-full rounded-lg bg-amber-500 py-4 text-lg font-bold text-black transition duration-300 hover:bg-amber-600"
            >
              Request Free Quote
            </button>

          </form>

        </div>

        {/* Google Map */}
        <div className="mt-20">
          <h3 className="mb-6 text-center text-3xl font-bold">
            Visit Our Office
          </h3>

          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <iframe
              src="https://www.google.com/maps?q=Ruiru,+Kenya&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

      </div>
    </section>
  );
}