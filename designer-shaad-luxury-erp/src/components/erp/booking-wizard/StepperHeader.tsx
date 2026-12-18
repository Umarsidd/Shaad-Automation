"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { step: 1, label: "Customer" },
  { step: 2, label: "Garment" },
  { step: 3, label: "Measurements" },
  { step: 4, label: "Materials" },
  { step: 5, label: "Payment" },
];

interface StepperHeaderProps {
  currentStep: number;
  onSelectStep: (step: number) => void;
}

export function StepperHeader({ currentStep, onSelectStep }: StepperHeaderProps) {
  return (
    <div className="border-b border-[#E5D9C5] bg-white px-4 py-5 sm:px-8 rounded-t-2xl">
      <div className="mx-auto flex max-w-4xl items-center justify-between">
        {STEPS.map((item, idx) => {
          const isCompleted = currentStep > item.step;
          const isActive = currentStep === item.step;

          return (
            <div key={item.step} className="flex flex-1 items-center last:flex-none">
              <button
                type="button"
                onClick={() => onSelectStep(item.step)}
                className="group flex flex-col items-center gap-1.5 focus:outline-none cursor-pointer"
              >
                <div
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold transition-all",
                    isActive
                      ? "border-[#50101F] bg-[#50101F] text-white shadow-sm ring-4 ring-[#50101F]/10"
                      : isCompleted
                      ? "border-[#C29A58] bg-[#C29A58] text-[#291820]"
                      : "border-[#D9CCB6] bg-white text-[#6E565E] group-hover:border-[#50101F]"
                  )}
                >
                  {isCompleted ? <Check className="h-4 w-4" /> : item.step}
                </div>
                <span
                  className={cn(
                    "text-xs tracking-wide transition-colors",
                    isActive
                      ? "font-semibold text-[#50101F]"
                      : "font-medium text-[#6E565E]"
                  )}
                >
                  {item.label}
                </span>
              </button>

              {idx < STEPS.length - 1 && (
                <div
                  className={cn(
                    "mx-2 mb-5 h-[1.5px] flex-1 transition-colors sm:mx-4",
                    currentStep > item.step ? "bg-[#C29A58]" : "bg-[#E5D9C5]"
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
