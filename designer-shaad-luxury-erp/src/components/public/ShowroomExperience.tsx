import { MapPin, Star, ExternalLink } from "lucide-react";
import { InstagramIcon } from "@/components/ui/instagram-icon";
import { BRAND } from "@/lib/brand";

const GALLERY_IMAGES = [
  {
    src: "/media/storefront.jpg",
    caption: "Designer Shaad Storefront · Vibhuti Khand",
  },
  {
    src: "/media/gallery-1.jpg",
    caption: "Bridal Zardozi & Couture Lounge",
  },
  {
    src: "/media/gallery-3.jpg",
    caption: "Bespoke Bridal & Groom Showcase",
  },
  {
    src: "/media/insta-2.jpg",
    caption: "Handcrafted Elegance & Trims",
  },
];

export function ShowroomExperience() {
  return (
    <section id="showroom" className="bg-[#291820] py-16 sm:py-24 px-4 sm:px-6 text-[#F8F3EA]">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C29A58]">
              The Showroom Experience
            </p>
            <h2 className="font-luxury mt-2 text-3xl font-semibold sm:text-5xl">
              An Intimate Couture Sanctuary
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#E5D9C5]/85">
              Visit our flagship boutique at {BRAND.addressShort} for private
              bridal and groom consultations under warm golden lighting. Review
              raw silk swatches, inspect hand-embroidery karigari up close, and
              finalize every detail with our master tailors.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={BRAND.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#C29A58] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#291820] transition hover:bg-[#d4ad6b] active:scale-[0.98]"
              >
                <MapPin className="h-4 w-4" />
                Open Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C29A58]/50 bg-[#50101F]/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F3EA] transition hover:border-[#C29A58] hover:bg-[#50101F]"
              >
                <InstagramIcon className="h-4 w-4 text-[#C29A58]" />
                {BRAND.instagramHandle}
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#C29A58]/25 pt-6">
              <div>
                <p className="font-luxury flex items-center gap-1 text-2xl sm:text-3xl font-semibold text-[#C29A58]">
                  {BRAND.rating}
                  <Star className="h-4 w-4 fill-[#C29A58] text-[#C29A58]" />
                </p>
                <p className="mt-1 text-xs text-[#E5D9C5]/75">
                  {BRAND.reviewCount} Google Reviews
                </p>
              </div>
              <div>
                <p className="font-luxury text-2xl sm:text-3xl font-semibold text-[#C29A58]">
                  {BRAND.instagramFollowers}
                </p>
                <p className="mt-1 text-xs text-[#E5D9C5]/75">
                  Instagram Community
                </p>
              </div>
              <div>
                <p className="font-luxury text-2xl sm:text-3xl font-semibold text-[#C29A58]">
                  100%
                </p>
                <p className="mt-1 text-xs text-[#E5D9C5]/75">
                  In-House Karigars
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-7">
            {GALLERY_IMAGES.map((img) => (
              <div
                key={img.caption}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#C29A58]/25 bg-[#3B0B16]"
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#291820]/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 right-3 text-[11px] sm:text-xs font-medium tracking-wide text-[#F8F3EA]">
                  {img.caption}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Google Maps Showroom Locator */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[#C29A58]/30 bg-[#3B0B16]/70 shadow-xl">
          <div className="flex flex-col justify-between gap-3 border-b border-[#C29A58]/20 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C29A58]" />
              <div>
                <p className="text-sm font-semibold text-[#F8F3EA]">
                  {BRAND.name} Couture · Vibhuti Khand
                </p>
                <p className="text-xs text-[#E5D9C5]/75">{BRAND.addressFull}</p>
              </div>
            </div>
            <a
              href={BRAND.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#C29A58]/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C29A58] transition hover:bg-[#C29A58] hover:text-[#291820]"
            >
              Get Directions
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="relative h-64 w-full sm:h-80">
            <iframe
              title="Designer Shaad Couture Google Map Location"
              src={BRAND.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
