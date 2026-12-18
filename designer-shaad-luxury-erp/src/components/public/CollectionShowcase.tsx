import Link from "next/link";
import { Sparkles, ArrowUpRight } from "lucide-react";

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
    image:
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Meher Champagne Bridal Set",
    subtitle: "Raw Silk & Tissue Organza",
    craft: "Antique Gold Resham & Sequins",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Begum Crimson Heritage Lehenga",
    subtitle: "Pure Katan Banarasi Brocade",
    craft: "Double Dupatta & Custom Veil",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80",
  },
];

const GROOM_PIECES: CoutureItem[] = [
  {
    title: "Nawab Ivory Zardozi Sherwani",
    subtitle: "Pure Raw Silk • Bandhgala Collar",
    craft: "Golden Bullion & Hand-set Kundan Buttons",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Shahi Burgundy Achkan",
    subtitle: "Silk Velvet • Asymmetric Drape",
    craft: "Tonal Threadwork & Custom Stole",
    image:
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Riyasat Champagne Jodhpuri",
    subtitle: "Jamawar Jacquard • Tailored Fit",
    craft: "Bespoke Pocket Square & Safa Pairing",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=80",
  },
];

function CoutureGrid({ items }: { items: CoutureItem[] }) {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {items.map((item) => (
        <article
          key={item.title}
          className="group overflow-hidden rounded-2xl border border-[#C29A58]/25 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="relative aspect-[3/4] overflow-hidden bg-[#291820]">
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#291820]/80 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-full border border-[#C29A58]/50 bg-[#291820]/75 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#C29A58] backdrop-blur-sm">
              {item.subtitle}
            </span>
          </div>
          <div className="p-6">
            <h3 className="font-luxury text-2xl font-semibold text-[#291820]">
              {item.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#6E565E]">{item.craft}</p>
            <Link
              href="/appointment"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#50101F] hover:text-[#C29A58]"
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
      <section id="bridal" className="bg-[#F8F3EA] py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C29A58]">
                <Sparkles className="h-3.5 w-3.5" />
                Bridal Couture Collection
              </p>
              <h2 className="font-luxury mt-2 text-4xl font-semibold text-[#291820] sm:text-5xl">
                Heirloom Bridal Lehengas
              </h2>
            </div>
            <Link
              href="/collections"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#50101F] underline underline-offset-4 hover:text-[#C29A58]"
            >
              View Full Bridal Lookbook
            </Link>
          </div>
          <CoutureGrid items={BRIDAL_PIECES} />
        </div>
      </section>

      <section id="groom" className="bg-[#291820] py-24 px-6 text-[#F8F3EA]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C29A58]">
                <Sparkles className="h-3.5 w-3.5" />
                Groom Couture Collection
              </p>
              <h2 className="font-luxury mt-2 text-4xl font-semibold text-[#F8F3EA] sm:text-5xl">
                Royal Sherwanis &amp; Achkans
              </h2>
            </div>
            <Link
              href="/collections"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C29A58] underline underline-offset-4 hover:text-[#F8F3EA]"
            >
              Explore Groom Editions
            </Link>
          </div>
          <CoutureGrid items={GROOM_PIECES} />
        </div>
      </section>
    </>
  );
}
