"use client";

import { useState } from "react";
import { Calendar, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export function AppointmentForm() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [serviceType, setServiceType] = useState("bridal_couture");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          phone,
          email,
          preferred_date: preferredDate,
          service_type: serviceType,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit appointment request.");
        return;
      }

      setSubmitted(true);
      setFullName("");
      setPhone("");
      setEmail("");
      setPreferredDate("");
      setNotes("");
    } catch {
      setError("Network error while submitting your request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="appointment" className="bg-[#F8F3EA] py-16 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-4xl rounded-3xl border border-[#C29A58]/40 bg-white p-6 shadow-xl sm:p-12">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C29A58]">
            <Calendar className="h-3.5 w-3.5" />
            Private Showroom Appointment
          </p>
          <h2 className="font-luxury mt-2 text-4xl font-semibold text-[#291820]">
            Reserve Your Consultation
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-[#6E565E]">
            Meet our senior couturier and master tailor for fabric curation,
            sketching, and precise measurements.
          </p>
        </div>

        {submitted ? (
          <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
            <h3 className="mt-3 font-luxury text-2xl font-semibold text-[#291820]">
              Appointment Request Received
            </h3>
            <p className="mt-1 text-sm text-[#6E565E]">
              Our showroom concierge will confirm your slot on WhatsApp shortly.
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-5"
              onClick={() => setSubmitted(false)}
            >
              Book Another Appointment
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#291820]">
                Full Name *
              </label>
              <Input
                required
                placeholder="e.g. Ayesha Siddiqui"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#291820]">
                WhatsApp / Phone *
              </label>
              <Input
                required
                placeholder="+91 98XXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#291820]">
                Email (Optional)
              </label>
              <Input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#291820]">
                Preferred Visit Date
              </label>
              <Input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#291820]">
                Service Interest *
              </label>
              <Select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
              >
                <option value="bridal_couture">Bridal Couture Lehenga</option>
                <option value="groom_sherwani">Groom Sherwani / Achkan</option>
                <option value="custom_made">Custom Made Outfit (Banwana)</option>
                <option value="stitching_alteration">
                  Stitching &amp; Alteration (Silai Karana)
                </option>
              </Select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#291820]">
                Occasion &amp; Notes
              </label>
              <Textarea
                placeholder="Share wedding date, preferred colors, or reference ideas..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            {error && (
              <div className="sm:col-span-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                {error}
              </div>
            )}

            <div className="sm:col-span-2 flex justify-center pt-2">
              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="min-w-[240px] rounded-full"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Request Showroom Visit"
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
