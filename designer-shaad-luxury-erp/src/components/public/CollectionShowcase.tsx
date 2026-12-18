import Link from "next/link";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/instagram-icon";
import { BRAND } from "@/lib/brand";

interface CoutureItem {
  title: string;
  subtitle: string;
  craft: string;
  image: string;
}

const BRIDAL_PIECES: CoutureItem[] = [
  {
    title: "Noor-e-Awadh Velvet Lehenga",
    subtitle: "Deep Burgundy Silk Velvet",
    craft: "Hand-worked Dabka, Kora & Pearl Zardozi",
    image: "/media/gallery-1.jpg",
  },
  {
    title: "Meher Champagne Bridal Set",
    subtitle: "Raw Silk & Tissue Organza",
    craft: "Antique Gold Resham & Sequins",
    image: "/media/showroom-cover.jpg",
  },
  {
    title: "Begum Crimson Heritage Lehenga",
    subtitle: "Pure Katan Banarasi Brocade",
    craft: "Double Dupatta & Custom Veil",
    image: "/media/gallery-3.jpg",
  },
];

const GROOM_PIECES: CoutureItem[] = [
  {
    title: "Nawab Ivory Zardozi Sherwani",
    subtitle: "Pure Raw Silk · Bandhgala Collar",
    craft: "Golden Bullion & Hand-set Kundan Buttons",
    image: "/media/gallery-2.jpg",
  },
  {
    title: "Shahi Burgundy Achkan",
    subtitle: "Silk Velvet · Asymmetric Drape",
    craft: "Tonal Threadwork & Custom Stole",
    image: "/media/gallery-4.jpg",
  },
  {
    title: "Riyasat Indo-Western Ensemble",
    subtitle: "Jamawar Jacquard · Tailored Fit",
    craft: "Bespoke Pocket Square & Safa Pairing",
    image: "/media/insta-1.jpg",
  },
];

function CoutureGrid({ items }: { items: CoutureItem[] }) {
  return (
    <div className="snap-scroll-x -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
      {items.map((item) => (
        <article
          key={item.title}
          className="group w-[82vw] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-2xl border border-[#C29A58]/25 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:w-auto md:max-w-none"
        >
          <div className="relative aspect-[3/4] overflow-hidden bg-[#291820]">
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#291820]/80 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 right-4 truncate rounded-full border border-[#C29A58]/50 bg-[#291820]/75 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#C29A58] backdrop-blur-sm">
              {item.subtitle}
            </span>
          </div>
          <div className="p-5 sm:p-6">
            <h3 className="font-luxury text-2xl font-semibold text-[#291820]">
              {item.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#6E565E]">{item.craft}</p>
            <Link
              href="/appointment"
              className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#50101F] transition-colors hover:text-[#C29A58]"
            >
              Reserve Private Trial
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function CollectionShowcase() {
  return (
    <>
      <section id="bridal" className="bg-[#F8F3EA] py-16 sm:py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 sm:mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C29A58]">
                <Sparkles className="h-3.5 w-3.5" />
                Bridal Couture Collection
              </p>
              <h2 className="font-luxury mt-2 text-3xl font-semibold text-[#291820] sm:text-5xl">
                Heirloom Bridal Lehengas
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/collections"
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[#50101F] underline underline-offset-4 hover:text-[#C29A58]"
              >
                View Full Bridal Lookbook
              </Link>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#6E565E] hover:text-[#50101F]"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#C29A58]" />
                {BRAND.instagramHandle}
              </a>
            </div>
          </div>
          <CoutureGrid items={BRIDAL_PIECES} />
        </div>
      </section>

      <section
        id="groom"
        className="border-t border-[#E5D9C5] bg-white py-16 sm:py-24 px-4 sm:px-6"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 sm:mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C29A58]">
                <Sparkles className="h-3.5 w-3.5" />
                Groom Couture Collection
              </p>
              <h2 className="font-luxury mt-2 text-3xl font-semibold text-[#291820] sm:text-5xl">
                Royal Sherwanis &amp; Achkans
              </h2>
            </div>
            <Link
              href="/appointment"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#50101F] underline underline-offset-4 hover:text-[#C29A58]"
            >
              Book Groom Styling Session
            </Link>
          </div>
          <CoutureGrid items={GROOM_PIECES} />
        </div>
      </section>
    </>
  );
}
