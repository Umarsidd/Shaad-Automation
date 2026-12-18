import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Zoya & Hamza",
    city: "Lucknow",
    quote:
      "My crimson bridal lehenga and Hamza's ivory zardozi sherwani looked regal under the mandap lights. Every fitting was effortless.",
  },
  {
    name: "Aman Khan",
    city: "Delhi NCR",
    quote:
      "I received WhatsApp updates as my sherwani moved from cutting to embroidery. The fit needed zero last-minute adjustments.",
  },
  {
    name: "Dr. Sana Farooqui",
    city: "Kanpur",
    quote:
      "Designer Shaad transformed my mother's vintage Banarasi sari into a couture reception gown with unmatched delicacy.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-[#50101F] py-16 sm:py-20 px-4 sm:px-6 text-[#F8F3EA]">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C29A58]">
            Client Stories
          </p>
          <h2 className="font-luxury mt-2 text-4xl font-semibold">
            Cherished Across Celebrations
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.name}
              className="rounded-2xl border border-[#C29A58]/30 bg-[#291820]/60 p-7 backdrop-blur-sm"
            >
              <div className="flex gap-1 text-[#C29A58]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#F8F3EA]/90">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-5 border-t border-[#C29A58]/20 pt-4">
                <p className="font-luxury text-lg font-semibold text-[#C29A58]">
                  {item.name}
                </p>
                <p className="text-xs text-[#E5D9C5]/70">{item.city}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
