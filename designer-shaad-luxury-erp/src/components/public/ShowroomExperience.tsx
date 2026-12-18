const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80",
    caption: "Zardozi Bridal Embroidery",
  },
  {
    src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    caption: "Bespoke Sherwani Tailoring",
  },
  {
    src: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    caption: "Private Bridal Lounge",
  },
  {
    src: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80",
    caption: "Hand-Finished Lapels & Trims",
  },
];

export function ShowroomExperience() {
  return (
    <section id="showroom" className="bg-[#291820] py-24 px-6 text-[#F8F3EA]">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C29A58]">
              The Showroom Experience
            </p>
            <h2 className="font-luxury mt-2 text-4xl font-semibold sm:text-5xl">
              An Intimate Couture Sanctuary
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#E5D9C5]/85">
              Step into our Hazratganj flagship for private bridal and groom
              consultations under warm golden lighting. Review raw silk
              swatches, inspect hand-embroidery karigari up close, and finalize
              every detail with our senior master tailors.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#C29A58]/25 pt-6">
              <div>
                <p className="font-luxury text-3xl font-semibold text-[#C29A58]">
                  18+
                </p>
                <p className="mt-1 text-xs text-[#E5D9C5]/75">
                  Years of Heritage
                </p>
              </div>
              <div>
                <p className="font-luxury text-3xl font-semibold text-[#C29A58]">
                  2,400+
                </p>
                <p className="mt-1 text-xs text-[#E5D9C5]/75">
                  Brides &amp; Grooms
                </p>
              </div>
              <div>
                <p className="font-luxury text-3xl font-semibold text-[#C29A58]">
                  100%
                </p>
                <p className="mt-1 text-xs text-[#E5D9C5]/75">
                  In-House Karigars
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            {GALLERY_IMAGES.map((img) => (
              <div
                key={img.caption}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#C29A58]/25"
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#291820]/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-medium tracking-wide text-[#F8F3EA]">
                  {img.caption}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
