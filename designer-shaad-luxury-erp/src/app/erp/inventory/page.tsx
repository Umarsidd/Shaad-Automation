"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { ErpShell } from "@/components/erp/ErpShell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";

interface InventoryRow {
  id: string;
  sku: string;
  name: string;
  category: string;
  unit: string;
  stock_qty: number;
  reorder_level: number;
  unit_cost: number;
}

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryRow[]>([]);
  const [sku, setSku] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("fabric");
  const [unit] = useState("meters");
  const [stockQty, setStockQty] = useState(10);
  const [unitCost] = useState(0);

  const load = () => {
    fetch("/api/inventory")
      .then((r) => (r.ok ? r.json() : { items: [] }))
      .then((d) => setItems(d.items || []));
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/inventory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sku,
        name,
        category,
        unit,
        stock_qty: Number(stockQty),
        unit_cost: Number(unitCost),
      }),
    });
    if (res.ok) {
      setSku("");
      setName("");
      load();
    }
  };

  return (
    <ErpShell title="Inventory">
      <div className="space-y-6">
        <div>
          <h2 className="font-luxury text-3xl font-semibold text-[#291820]">
            Fabrics, Trims &amp; Stock
          </h2>
          <p className="text-sm text-[#6E565E]">
            Monitor showroom fabric rolls, zardozi threads, and low-stock
            alerts.
          </p>
        </div>

        <Card>
          <CardContent className="p-5">
            <form
              onSubmit={handleAdd}
              className="grid gap-3 sm:grid-cols-6 items-end"
            >
              <div>
                <label className="mb-1 block text-xs font-semibold">SKU</label>
                <Input
                  required
                  placeholder="FAB-009"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold">
                  Material Name
                </label>
                <Input
                  required
                  placeholder="Pure Tissue Organza"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">
                  Category
                </label>
                <Select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="fabric">Fabric</option>
                  <option value="embroidery">Embroidery</option>
                  <option value="trim">Trim</option>
                  <option value="accessory">Accessory</option>
                </Select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">
                  Qty ({unit})
                </label>
                <Input
                  type="number"
                  value={stockQty}
                  onChange={(e) => setStockQty(Number(e.target.value))}
                />
              </div>
              <Button type="submit">
                <Plus className="h-4 w-4" />
                Add Stock
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8F3EA] text-xs uppercase tracking-wider text-[#50101F]">
                  <tr>
                    <th className="px-5 py-3.5">SKU</th>
                    <th className="px-5 py-3.5">Material</th>
                    <th className="px-5 py-3.5">Category</th>
                    <th className="px-5 py-3.5">Stock</th>
                    <th className="px-5 py-3.5">Unit Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3E8D2]">
                  {items.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-5 py-10 text-center text-[#6E565E]"
                      >
                        No inventory items found.
                      </td>
                    </tr>
                  ) : (
                    items.map((item) => (
                      <tr key={item.id}>
                        <td className="px-5 py-3.5 font-mono text-xs text-[#50101F]">
                          {item.sku}
                        </td>
                        <td className="px-5 py-3.5 font-medium">{item.name}</td>
                        <td className="px-5 py-3.5 capitalize">
                          {item.category}
                        </td>
                        <td className="px-5 py-3.5">
                          <Badge
                            variant={
                              item.stock_qty <= item.reorder_level
                                ? "danger"
                                : "success"
                            }
                          >
                            {item.stock_qty} {item.unit}
                          </Badge>
                        </td>
                        <td className="px-5 py-3.5">
                          {formatCurrency(item.unit_cost)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </ErpShell>
  );
}
