"use client";

import { useEffect, useState } from "react";
import { Ruler, Plus, History, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  GARMENT_MEASUREMENT_FIELDS,
  type GarmentItem,
  type GarmentMeasurementEntry,
} from "./types";

interface Step3MeasurementsProps {
  customerId?: string;
  garments: GarmentItem[];
  measurements: GarmentMeasurementEntry[];
  onChangeMeasurements: (entries: GarmentMeasurementEntry[]) => void;
}

interface SavedHistoryProfile {
  id: string;
  garment_type: string;
  measurements: Record<string, string>;
  notes: string | null;
  created_at: string;
}

export function Step3Measurements({
  customerId,
  garments,
  measurements,
  onChangeMeasurements,
}: Step3MeasurementsProps) {
  const [history, setHistory] = useState<SavedHistoryProfile[]>([]);
  const [newFieldName, setNewFieldName] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!customerId) return;
    fetch(`/api/customers/${customerId}/measurements`)
      .then((res) => (res.ok ? res.json() : { profiles: [] }))
      .then((data) => setHistory(data.profiles || []))
      .catch(() => setHistory([]));
  }, [customerId]);

  const getEntry = (garment: GarmentItem): GarmentMeasurementEntry => {
    return (
      measurements.find((m) => m.garment_id === garment.id) || {
        garment_id: garment.id,
        garment_type: garment.garment_type,
        measurements: {},
        custom_fields: [],
        notes: "",
      }
    );
  };

  const upsertEntry = (updated: GarmentMeasurementEntry) => {
    const exists = measurements.some((m) => m.garment_id === updated.garment_id);
    if (exists) {
      onChangeMeasurements(
        measurements.map((m) =>
          m.garment_id === updated.garment_id ? updated : m
        )
      );
    } else {
      onChangeMeasurements([...measurements, updated]);
    }
  };

  const applySavedProfile = (
    garment: GarmentItem,
    saved: SavedHistoryProfile
  ) => {
    const current = getEntry(garment);
    upsertEntry({
      ...current,
      measurements: { ...current.measurements, ...saved.measurements },
      notes: saved.notes || current.notes,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-[#291820]">
            Garment Measurements &amp; Fit Profiles
          </h2>
          <p className="text-xs text-[#6E565E]">
            Record measurements in inches. Saved customer profiles can be
            applied in one click.
          </p>
        </div>
      </div>

      {history.length > 0 && (
        <div className="rounded-2xl border border-[#C29A58]/40 bg-[#FDF5E8] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#50101F]">
            <History className="h-4 w-4 text-[#C29A58]" />
            Saved Customer Measurement History
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {history.map((profile) => (
              <button
                key={profile.id}
                type="button"
                onClick={() => {
                  const target =
                    garments.find(
                      (g) => g.garment_type === profile.garment_type
                    ) || garments[0];
                  if (target) applySavedProfile(target, profile);
                }}
                className="rounded-xl border border-[#C29A58]/50 bg-white px-3 py-1.5 text-xs font-medium text-[#291820] hover:bg-[#50101F] hover:text-white cursor-pointer"
              >
                Load {profile.garment_type} (
                {new Date(profile.created_at).toLocaleDateString()})
              </button>
            ))}
          </div>
        </div>
      )}

      {garments.map((garment, idx) => {
        const entry = getEntry(garment);
        const standardFields = GARMENT_MEASUREMENT_FIELDS[
          garment.garment_type
        ] || ["Chest", "Waist", "Hip", "Shoulder", "Length"];

        return (
          <div
            key={garment.id}
            className="rounded-2xl border border-[#E5D9C5] bg-white p-5 shadow-xs space-y-5"
          >
            <div className="flex items-center gap-2 border-b border-[#F3E8D2] pb-3">
              <Ruler className="h-4 w-4 text-[#50101F]" />
              <span className="text-sm font-semibold text-[#50101F]">
                #{idx + 1} {garment.garment_type} ({garment.quantity} pcs)
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {standardFields.map((field) => (
                <div key={field}>
                  <label className="mb-1 block text-xs font-medium text-[#6E565E]">
                    {field} (in)
                  </label>
                  <Input
                    placeholder="0.0"
                    value={entry.measurements[field] || ""}
                    onChange={(e) =>
                      upsertEntry({
                        ...entry,
                        measurements: {
                          ...entry.measurements,
                          [field]: e.target.value,
                        },
                      })
                    }
                  />
                </div>
              ))}

              {entry.custom_fields.map((cf, cfIdx) => (
                <div key={`${cf.label}-${cfIdx}`} className="relative">
                  <div className="mb-1 flex items-center justify-between">
                    <label className="text-xs font-medium text-[#50101F]">
                      {cf.label}
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        upsertEntry({
                          ...entry,
                          custom_fields: entry.custom_fields.filter(
                            (_, i) => i !== cfIdx
                          ),
                        })
                      }
                      className="text-rose-700 hover:text-rose-900 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                  <Input
                    placeholder="Value"
                    value={cf.value}
                    onChange={(e) =>
                      upsertEntry({
                        ...entry,
                        custom_fields: entry.custom_fields.map((item, i) =>
                          i === cfIdx ? { ...item, value: e.target.value } : item
                        ),
                      })
                    }
                  />
                </div>
              ))}
            </div>

            {/* Add Custom Field */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Input
                className="max-w-xs"
                placeholder="Add custom field (e.g. Flare / Ghera)"
                value={newFieldName[garment.id] || ""}
                onChange={(e) =>
                  setNewFieldName({
                    ...newFieldName,
                    [garment.id]: e.target.value,
                  })
                }
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  const label = (newFieldName[garment.id] || "").trim();
                  if (!label) return;
                  upsertEntry({
                    ...entry,
                    custom_fields: [...entry.custom_fields, { label, value: "" }],
                  });
                  setNewFieldName({ ...newFieldName, [garment.id]: "" });
                }}
              >
                <Plus className="h-3.5 w-3.5" />
                Add Custom Field
              </Button>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#291820]">
                Measurement &amp; Posture Notes
              </label>
              <Textarea
                placeholder="e.g. Slight slope on right shoulder, keep 1.5 inch seam margin..."
                value={entry.notes}
                onChange={(e) =>
                  upsertEntry({ ...entry, notes: e.target.value })
                }
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
