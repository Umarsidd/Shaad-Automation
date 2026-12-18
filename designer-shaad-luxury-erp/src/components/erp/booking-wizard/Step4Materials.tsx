"use client";

import { useEffect, useState } from "react";
import { Boxes, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { GarmentItem, MaterialAllocationItem } from "./types";

interface InventoryOption {
  id: string;
  sku: string;
  name: string;
  category: string;
  unit: string;
  stock_qty: number;
}

interface Step4MaterialsProps {
  garments: GarmentItem[];
  materials: MaterialAllocationItem[];
  onChangeMaterials: (materials: MaterialAllocationItem[]) => void;
}

export function Step4Materials({
  garments,
  materials,
  onChangeMaterials,
}: Step4MaterialsProps) {
  const [inventory, setInventory] = useState<InventoryOption[]>([]);
  const [selectedGarmentId, setSelectedGarmentId] = useState(
    garments[0]?.id || ""
  );
  const [selectedInventoryId, setSelectedInventoryId] = useState("");
  const [customName, setCustomName] = useState("");
  const [qty, setQty] = useState(1);
  const [unit, setUnit] = useState("meters");
  const [isCustom, setIsCustom] = useState(false);

  useEffect(() => {
    fetch("/api/inventory")
      .then((res) => (res.ok ? res.json() : { items: [] }))
      .then((data) => {
        const items = data.items || [];
        setInventory(items);
        if (items.length > 0) {
          setSelectedInventoryId(items[0].id);
          setUnit(items[0].unit);
        }
      })
      .catch(() => setInventory([]));
  }, []);

  const addMaterial = () => {
    const garmentId = selectedGarmentId || garments[0]?.id;
    if (!garmentId) return;

    if (isCustom) {
      if (!customName.trim()) return;
      onChangeMaterials([
        ...materials,
        {
          id: crypto.randomUUID(),
          garment_id: garmentId,
          material_name: customName.trim(),
          quantity: qty,
          unit,
          allocation_status: "planned",
          is_custom: true,
        },
      ]);
      setCustomName("");
      return;
    }

    const inv = inventory.find((i) => i.id === selectedInventoryId);
    if (!inv) return;

    onChangeMaterials([
      ...materials,
      {
        id: crypto.randomUUID(),
        garment_id: garmentId,
        inventory_item_id: inv.id,
        material_name: `${inv.name} (${inv.sku})`,
        quantity: qty,
        unit: inv.unit,
        allocation_status: "allocated",
        is_custom: false,
      },
    ]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-[#291820]">
          Fabrics, Trims &amp; Material Allocation
        </h2>
        <p className="text-xs text-[#6E565E]">
          Allocate in-stock showroom fabrics or record custom sourced
          materials for each garment.
        </p>
      </div>

      <div className="rounded-2xl border border-[#E5D9C5] bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setIsCustom(false)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
              !isCustom
                ? "bg-[#50101F] text-white"
                : "bg-[#F8F3EA] text-[#291820]"
            }`}
          >
            From Showroom Stock
          </button>
          <button
            type="button"
            onClick={() => setIsCustom(true)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
              isCustom
                ? "bg-[#50101F] text-white"
                : "bg-[#F8F3EA] text-[#291820]"
            }`}
          >
            Custom / Client Fabric
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-12 items-end">
          <div className="sm:col-span-3">
            <label className="mb-1 block text-xs font-semibold text-[#291820]">
              Garment
            </label>
            <Select
              value={selectedGarmentId || garments[0]?.id || ""}
              onChange={(e) => setSelectedGarmentId(e.target.value)}
            >
              {garments.map((g, i) => (
                <option key={g.id} value={g.id}>
                  #{i + 1} {g.garment_type}
                </option>
              ))}
            </Select>
          </div>

          <div className="sm:col-span-5">
            <label className="mb-1 block text-xs font-semibold text-[#291820]">
              {isCustom ? "Custom Material Name" : "Inventory Fabric / Trim"}
            </label>
            {isCustom ? (
              <Input
                placeholder="e.g. Client Heirloom Banarasi Brocade"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
              />
            ) : (
              <Select
                value={selectedInventoryId}
                onChange={(e) => {
                  setSelectedInventoryId(e.target.value);
                  const found = inventory.find((i) => i.id === e.target.value);
                  if (found) setUnit(found.unit);
                }}
              >
                {inventory.length === 0 ? (
                  <option value="">No inventory loaded</option>
                ) : (
                  inventory.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} — {item.stock_qty} {item.unit} avail.
                    </option>
                  ))
                )}
              </Select>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-[#291820]">
              Qty ({unit})
            </label>
            <Input
              type="number"
              min={0.5}
              step={0.5}
              value={qty}
              onChange={(e) => setQty(Math.max(0.5, Number(e.target.value) || 1))}
            />
          </div>

          <div className="sm:col-span-2">
            <Button type="button" onClick={addMaterial} className="w-full">
              <Plus className="h-4 w-4" />
              Add
            </Button>
          </div>
        </div>
      </div>

      {/* Allocated Materials List */}
      <div className="rounded-2xl border border-[#E5D9C5] bg-white overflow-hidden">
        {materials.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center text-sm text-[#6E565E]">
            <Boxes className="mb-2 h-8 w-8 text-[#C29A58]" />
            No materials allocated yet. Add fabrics or trims above.
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F8F3EA] text-xs uppercase tracking-wider text-[#50101F]">
              <tr>
                <th className="px-4 py-3">Garment</th>
                <th className="px-4 py-3">Material</th>
                <th className="px-4 py-3">Quantity</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3E8D2]">
              {materials.map((m) => {
                const g = garments.find((x) => x.id === m.garment_id);
                return (
                  <tr key={m.id}>
                    <td className="px-4 py-3 font-medium">
                      {g?.garment_type || "Garment"}
                    </td>
                    <td className="px-4 py-3">{m.material_name}</td>
                    <td className="px-4 py-3">
                      {m.quantity} {m.unit}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-[#FDF5E8] px-2.5 py-0.5 text-xs font-medium text-[#7A5820]">
                        {m.allocation_status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          onChangeMaterials(
                            materials.filter((item) => item.id !== m.id)
                          )
                        }
                        className="text-rose-700 hover:text-rose-900 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4 inline" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
