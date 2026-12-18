"use client";

import { CreditCard, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { formatCurrency } from "@/lib/utils";
import type { GarmentItem } from "./types";

interface Step5PaymentProps {
  garments: GarmentItem[];
  discount: number;
  advancePaid: number;
  paymentMethod: "cash" | "upi" | "card" | "bank_transfer";
  promisedDeliveryDate: string;
  onUpdateGarmentPrice: (garmentId: string, unitPrice: number) => void;
  onChangePayment: (patch: {
    discount?: number;
    advance_paid?: number;
    payment_method?: "cash" | "upi" | "card" | "bank_transfer";
    promised_delivery_date?: string;
  }) => void;
}

export function Step5Payment({
  garments,
  discount,
  advancePaid,
  paymentMethod,
  promisedDeliveryDate,
  onUpdateGarmentPrice,
  onChangePayment,
}: Step5PaymentProps) {
  const subtotal = garments.reduce(
    (sum, g) => sum + (g.unit_price || 0) * (g.quantity || 1),
    0
  );
  const totalAmount = Math.max(subtotal - (discount || 0), 0);
  const balanceDue = Math.max(totalAmount - (advancePaid || 0), 0);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Item-wise Pricing */}
      <div className="lg:col-span-7 space-y-4">
        <h2 className="text-lg font-semibold text-[#291820]">
          Item-wise Pricing &amp; Delivery
        </h2>

        <div className="rounded-2xl border border-[#E5D9C5] bg-white p-5 space-y-4">
          {garments.map((g, i) => (
            <div
              key={g.id}
              className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F3E8D2] pb-3.5 last:border-0 last:pb-0"
            >
              <div>
                <p className="text-sm font-semibold text-[#291820]">
                  #{i + 1} {g.garment_type}
                </p>
                <p className="text-xs text-[#6E565E]">
                  {g.design_style} • Qty: {g.quantity}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-36">
                  <label className="mb-1 block text-[11px] text-[#8A756B]">
                    Unit Price (INR)
                  </label>
                  <Input
                    type="number"
                    min={0}
                    value={g.unit_price || ""}
                    placeholder="0"
                    onChange={(e) =>
                      onUpdateGarmentPrice(
                        g.id,
                        Math.max(0, Number(e.target.value) || 0)
                      )
                    }
                  />
                </div>
                <div className="w-28 text-right">
                  <span className="block text-[11px] text-[#8A756B]">
                    Line Total
                  </span>
                  <span className="text-sm font-semibold text-[#50101F]">
                    {formatCurrency((g.unit_price || 0) * (g.quantity || 1))}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#291820]">
              <CreditCard className="h-3.5 w-3.5 text-[#50101F]" />
              Payment Method
            </label>
            <Select
              value={paymentMethod}
              onChange={(e) =>
                onChangePayment({
                  payment_method: e.target.value as
                    | "cash"
                    | "upi"
                    | "card"
                    | "bank_transfer",
                })
              }
            >
              <option value="upi">UPI / QR</option>
              <option value="cash">Cash</option>
              <option value="card">Card</option>
              <option value="bank_transfer">Bank Transfer</option>
            </Select>
          </div>

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#291820]">
              <Calendar className="h-3.5 w-3.5 text-[#50101F]" />
              Promised Delivery Date *
            </label>
            <Input
              type="date"
              required
              value={promisedDeliveryDate}
              onChange={(e) =>
                onChangePayment({ promised_delivery_date: e.target.value })
              }
            />
          </div>
        </div>
      </div>

      {/* Payment Summary Card */}
      <div className="lg:col-span-5">
        <div className="rounded-2xl border border-[#C29A58]/50 bg-[#FDF5E8] p-6 space-y-4">
          <h3 className="font-luxury text-2xl font-semibold text-[#50101F]">
            Booking Summary
          </h3>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6E565E]">Subtotal</span>
              <span className="font-semibold text-[#291820]">
                {formatCurrency(subtotal)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-[#6E565E]">Discount (INR)</span>
              <Input
                type="number"
                min={0}
                className="h-9 w-32 text-right"
                value={discount || ""}
                placeholder="0"
                onChange={(e) =>
                  onChangePayment({
                    discount: Math.max(0, Number(e.target.value) || 0),
                  })
                }
              />
            </div>

            <div className="flex justify-between border-t border-[#E5D9C5] pt-3 text-base font-semibold">
              <span className="text-[#291820]">Total Payable</span>
              <span className="text-[#50101F]">{formatCurrency(totalAmount)}</span>
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <span className="text-[#6E565E]">Advance Paid (INR)</span>
              <Input
                type="number"
                min={0}
                className="h-9 w-32 text-right"
                value={advancePaid || ""}
                placeholder="0"
                onChange={(e) =>
                  onChangePayment({
                    advance_paid: Math.max(0, Number(e.target.value) || 0),
                  })
                }
              />
            </div>

            <div className="flex justify-between rounded-xl bg-[#50101F] px-4 py-3 text-[#F8F3EA]">
              <span className="text-xs uppercase tracking-wider text-[#C29A58]">
                Remaining Balance
              </span>
              <span className="text-base font-bold">
                {formatCurrency(balanceDue)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
