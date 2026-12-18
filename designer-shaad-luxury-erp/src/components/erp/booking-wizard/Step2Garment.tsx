"use client";

import { useRef, useState } from "react";
import {
  Plus,
  Trash2,
  Image as ImageIcon,
  Video,
  Mic,
  Square,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  DEFAULT_GARMENT_TYPES,
  DESIGN_STYLES,
  type GarmentItem,
  type DesignReferenceItem,
} from "./types";

interface Step2GarmentProps {
  garments: GarmentItem[];
  onChangeGarments: (garments: GarmentItem[]) => void;
}

export function Step2Garment({
  garments,
  onChangeGarments,
}: Step2GarmentProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [activeGarmentForUpload, setActiveGarmentForUpload] = useState<
    string | null
  >(null);
  const [recordingGarmentId, setRecordingGarmentId] = useState<string | null>(
    null
  );
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const updateGarment = (id: string, patch: Partial<GarmentItem>) => {
    onChangeGarments(
      garments.map((g) => (g.id === id ? { ...g, ...patch } : g))
    );
  };

  const addGarment = () => {
    onChangeGarments([
      ...garments,
      {
        id: crypto.randomUUID(),
        garment_type: "Sherwani",
        quantity: 1,
        design_style: "Golden Embroidery",
        fabric_description: "",
        unit_price: 0,
        notes: "",
        references: [],
      },
    ]);
  };

  const removeGarment = (id: string) => {
    if (garments.length <= 1) return;
    onChangeGarments(garments.filter((g) => g.id !== id));
  };

  const handleFilesSelected = (
    e: React.ChangeEvent<HTMLInputElement>,
    garmentId: string
  ) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const newRefs: DesignReferenceItem[] = files.map((file) => {
      const isVideo = file.type.startsWith("video/");
      const isAudio = file.type.startsWith("audio/");
      return {
        id: crypto.randomUUID(),
        media_type: isVideo ? "video" : isAudio ? "voice" : "photo",
        file_name: file.name,
        preview_url: URL.createObjectURL(file),
      };
    });

    const target = garments.find((g) => g.id === garmentId);
    if (target) {
      updateGarment(garmentId, {
        references: [...target.references, ...newRefs],
      });
    }
    e.target.value = "";
  };

  const toggleVoiceRecording = async (garmentId: string) => {
    if (recordingGarmentId === garmentId && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecordingGarmentId(null);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        const target = garments.find((g) => g.id === garmentId);
        if (target) {
          updateGarment(garmentId, {
            references: [
              ...target.references,
              {
                id: crypto.randomUUID(),
                media_type: "voice",
                file_name: `Voice-Note-${new Date().toLocaleTimeString()}.webm`,
                preview_url: url,
              },
            ],
          });
        }
        stream.getTracks().forEach((t) => t.stop());
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecordingGarmentId(garmentId);
    } catch {
      alert("Microphone permission is required to record a design voice note.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[#291820]">
            Garment Details &amp; Design References
          </h2>
          <p className="text-xs text-[#6E565E]">
            Add one or more garments to this booking with photo, video, or voice
            references.
          </p>
        </div>
        <Button type="button" variant="outline" onClick={addGarment}>
          <Plus className="h-4 w-4" />
          Add Another Garment
        </Button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*,video/*,audio/*"
        className="hidden"
        onChange={(e) => {
          if (activeGarmentForUpload) {
            handleFilesSelected(e, activeGarmentForUpload);
          }
        }}
      />

      {garments.map((garment, idx) => (
        <div
          key={garment.id}
          className="rounded-2xl border border-[#E5D9C5] bg-white p-5 shadow-xs space-y-5"
        >
          <div className="flex items-center justify-between border-b border-[#F3E8D2] pb-3">
            <span className="text-sm font-semibold text-[#50101F]">
              Garment #{idx + 1}
            </span>
            {garments.length > 1 && (
              <button
                type="button"
                onClick={() => removeGarment(garment.id)}
                className="inline-flex items-center gap-1 text-xs text-rose-700 hover:underline cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <label className="mb-1.5 block text-xs font-semibold text-[#291820]">
                Garment Type *
              </label>
              <Select
                value={garment.garment_type}
                onChange={(e) =>
                  updateGarment(garment.id, { garment_type: e.target.value })
                }
              >
                {DEFAULT_GARMENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-[#291820]">
                Qty *
              </label>
              <Input
                type="number"
                min={1}
                value={garment.quantity}
                onChange={(e) =>
                  updateGarment(garment.id, {
                    quantity: Math.max(1, Number(e.target.value) || 1),
                  })
                }
              />
            </div>

            <div className="sm:col-span-5">
              <label className="mb-1.5 block text-xs font-semibold text-[#291820]">
                Design / Style
              </label>
              <Select
                value={garment.design_style}
                onChange={(e) =>
                  updateGarment(garment.id, { design_style: e.target.value })
                }
              >
                {DESIGN_STYLES.map((style) => (
                  <option key={style} value={style}>
                    {style}
                  </option>
                ))}
              </Select>
            </div>

            <div className="sm:col-span-6">
              <label className="mb-1.5 block text-xs font-semibold text-[#291820]">
                Fabric Description
              </label>
              <Input
                placeholder="e.g. Ivory Banarasi Raw Silk with velvet collar"
                value={garment.fabric_description}
                onChange={(e) =>
                  updateGarment(garment.id, {
                    fabric_description: e.target.value,
                  })
                }
              />
            </div>

            <div className="sm:col-span-6">
              <label className="mb-1.5 block text-xs font-semibold text-[#291820]">
                Styling Notes
              </label>
              <Textarea
                className="min-h-[40px]"
                placeholder="Collar height, button style, embroidery density..."
                value={garment.notes}
                onChange={(e) =>
                  updateGarment(garment.id, { notes: e.target.value })
                }
              />
            </div>
          </div>

          {/* Design Reference (Photo / Video / Voice) — Matches reference strip */}
          <div>
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#291820]">
                Design Reference{" "}
                <span className="font-normal text-xs text-[#6E565E]">
                  (Photo / Video / Voice)
                </span>
              </span>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant={
                    recordingGarmentId === garment.id ? "danger" : "outline"
                  }
                  onClick={() => toggleVoiceRecording(garment.id)}
                >
                  {recordingGarmentId === garment.id ? (
                    <>
                      <Square className="h-3.5 w-3.5" />
                      Stop Voice Note
                    </>
                  ) : (
                    <>
                      <Mic className="h-3.5 w-3.5 text-[#50101F]" />
                      Record Voice
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {garment.references.map((refItem) => (
                <div
                  key={refItem.id}
                  className="group relative h-24 w-36 overflow-hidden rounded-xl border border-[#E5D9C5] bg-[#F8F3EA]"
                >
                  {refItem.media_type === "photo" && (
                    <img
                      src={refItem.preview_url}
                      alt={refItem.file_name}
                      className="h-full w-full object-cover"
                    />
                  )}
                  {refItem.media_type === "video" && (
                    <div className="relative h-full w-full bg-[#291820]">
                      <video
                        src={refItem.preview_url}
                        className="h-full w-full object-cover opacity-80"
                      />
                      <Play className="absolute inset-0 m-auto h-7 w-7 text-white drop-shadow" />
                    </div>
                  )}
                  {refItem.media_type === "voice" && (
                    <div className="flex h-full w-full flex-col items-center justify-center p-2 text-center">
                      <Mic className="h-5 w-5 text-[#50101F]" />
                      <audio
                        src={refItem.preview_url}
                        controls
                        className="mt-1 h-6 w-full"
                      />
                    </div>
                  )}

                  <button
                    type="button"
                    aria-label="Remove reference"
                    onClick={() =>
                      updateGarment(garment.id, {
                        references: garment.references.filter(
                          (r) => r.id !== refItem.id
                        ),
                      })
                    }
                    className="absolute right-1.5 top-1.5 hidden rounded-full bg-black/70 p-1 text-white group-hover:block cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={() => {
                  setActiveGarmentForUpload(garment.id);
                  fileInputRef.current?.click();
                }}
                className="flex h-24 w-36 flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#C29A58] bg-[#F8F3EA]/60 text-xs font-medium text-[#50101F] transition hover:bg-[#F3E8D2] cursor-pointer"
              >
                <div className="flex items-center gap-1.5">
                  <ImageIcon className="h-4 w-4" />
                  <Video className="h-4 w-4" />
                </div>
                <span>+ Add More</span>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
