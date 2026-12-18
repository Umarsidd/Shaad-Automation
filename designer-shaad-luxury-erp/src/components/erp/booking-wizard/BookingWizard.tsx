"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Save,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StepperHeader } from "./StepperHeader";
import { Step1Customer } from "./Step1Customer";
import { Step2Garment } from "./Step2Garment";
import { Step3Measurements } from "./Step3Measurements";
import { Step4Materials } from "./Step4Materials";
import { Step5Payment } from "./Step5Payment";
import type { BookingWizardState } from "./types";

const INITIAL_STATE: BookingWizardState = {
  customer: {
    full_name: "",
    whatsapp_number: "",
    location: "",
  },
  booking_type: "custom_made",
  garments: [
    {
      id: "garment-1",
      garment_type: "Sherwani",
      quantity: 1,
      design_style: "Golden Embroidery",
      fabric_description: "",
      unit_price: 0,
      notes: "",
      references: [],
    },
  ],
  measurements: [],
  materials: [],
  discount: 0,
  advance_paid: 0,
  payment_method: "upi",
  promised_delivery_date: "",
};

export function BookingWizard({
  initialState,
  initialCustomer,
}: {
  initialState?: BookingWizardState;
  initialCustomer?: { full_name: string; whatsapp_number: string; location?: string | null };
}) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [state, setState] = useState<BookingWizardState>(
    initialState || (initialCustomer ? {
      ...INITIAL_STATE,
      customer: {
        ...INITIAL_STATE.customer,
        full_name: initialCustomer.full_name,
        whatsapp_number: initialCustomer.whatsapp_number,
        location: initialCustomer.location || "",
      },
    } : INITIAL_STATE)
  );
  const [saving, setSaving] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const validateStep = (targetStep: number): string | null => {
    if (targetStep >= 2) {
      if (!state.customer.full_name.trim()) {
        return "Customer full name is required.";
      }
      if (!state.customer.whatsapp_number.trim()) {
        return "Customer WhatsApp number is required.";
      }
    }
    if (targetStep >= 3) {
      if (state.garments.length === 0) {
        return "Add at least one garment to continue.";
      }
    }
    return null;
  };

  const persistDraft = async (nextStep: number): Promise<string | null> => {
    setSaving(true);
    setError(null);
    setNotice(null);

    try {
      const endpoint = state.booking_id
        ? `/api/bookings/${state.booking_id}`
        : "/api/bookings";
      const method = state.booking_id ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...state, current_step: nextStep }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to save booking draft.");
        return null;
      }

      setState((prev) => ({
        ...prev,
        booking_id: data.booking.id,
        booking_code: data.booking.booking_code,
        customer: {
          ...prev.customer,
          id: data.booking.customer_id,
        },
      }));
      setNotice(`Draft saved (${data.booking.booking_code})`);
      return data.booking.id as string;
    } catch {
      setError("Network error while saving draft.");
      return null;
    } finally {
      setSaving(false);
    }
  };

  const handleNext = async () => {
    const validationError = validateStep(step + 1);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    if (step < 5) {
      const nextStep = step + 1;
      await persistDraft(nextStep);
      setStep(nextStep);
    }
  };

  const handleConfirmBooking = async () => {
    if (!state.promised_delivery_date) {
      setError("Please select a promised delivery date before confirming.");
      return;
    }

    setConfirming(true);
    setError(null);

    try {
      const bookingId = state.booking_id || (await persistDraft(5));
      if (!bookingId) return;

      const res = await fetch(`/api/bookings/${bookingId}/confirm`, {
        method: "POST",
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to confirm booking.");
        return;
      }

      router.push(`/erp/orders?created=${encodeURIComponent(data.order.order_number)}`);
    } catch {
      setError("Network error while confirming booking.");
    } finally {
      setConfirming(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl rounded-2xl border border-[#E5D9C5] bg-white shadow-[0_8px_30px_-8px_rgba(41,24,32,0.08)]">
      <StepperHeader
        currentStep={step}
        onSelectStep={(target) => {
          const err = validateStep(target);
          if (err) {
            setError(err);
            return;
          }
          setError(null);
          setStep(target);
        }}
      />

      <div className="p-5 sm:p-8">
        {error && (
          <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {error}
          </div>
        )}
        {notice && !error && (
          <div className="mb-6 rounded-xl border border-[#C29A58]/40 bg-[#FDF5E8] px-4 py-2.5 text-xs font-medium text-[#7A5820]">
            {notice}
          </div>
        )}

        {step === 1 && (
          <Step1Customer
            customer={state.customer}
            bookingType={state.booking_type}
            onChangeCustomer={(customer) =>
              setState((prev) => ({ ...prev, customer }))
            }
            onChangeBookingType={(booking_type) =>
              setState((prev) => ({ ...prev, booking_type }))
            }
          />
        )}

        {step === 2 && (
          <Step2Garment
            garments={state.garments}
            onChangeGarments={(garments) =>
              setState((prev) => ({ ...prev, garments }))
            }
          />
        )}

        {step === 3 && (
          <Step3Measurements
            customerId={state.customer.id}
            garments={state.garments}
            measurements={state.measurements}
            onChangeMeasurements={(measurements) =>
              setState((prev) => ({ ...prev, measurements }))
            }
          />
        )}

        {step === 4 && (
          <Step4Materials
            garments={state.garments}
            materials={state.materials}
            onChangeMaterials={(materials) =>
              setState((prev) => ({ ...prev, materials }))
            }
          />
        )}

        {step === 5 && (
          <Step5Payment
            garments={state.garments}
            discount={state.discount}
            advancePaid={state.advance_paid}
            paymentMethod={state.payment_method}
            promisedDeliveryDate={state.promised_delivery_date}
            onUpdateGarmentPrice={(garmentId, unit_price) =>
              setState((prev) => ({
                ...prev,
                garments: prev.garments.map((g) =>
                  g.id === garmentId ? { ...g, unit_price } : g
                ),
              }))
            }
            onChangePayment={(patch) =>
              setState((prev) => ({ ...prev, ...patch }))
            }
          />
        )}

        {/* Wizard Footer Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5D9C5] pt-6">
          <div className="flex items-center gap-3">
            {step > 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            )}

            <Button
              type="button"
              variant="outline"
              disabled={saving}
              onClick={() => persistDraft(step)}
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4 text-[#50101F]" />
              )}
              Save Draft
            </Button>
          </div>

          <div>
            {step < 5 ? (
              <Button type="button" onClick={handleNext} disabled={saving}>
                Next
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="button"
                variant="gold"
                size="lg"
                disabled={confirming}
                onClick={handleConfirmBooking}
              >
                {confirming ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Confirming...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Confirm Booking
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
