export type BookingType = "custom_made" | "stitching_alteration";
export type MediaType = "photo" | "video" | "voice";

export interface CustomerInput {
  id?: string;
  full_name: string;
  whatsapp_number: string;
  location: string;
}

export interface DesignReferenceItem {
  id: string;
  media_type: MediaType;
  file_name: string;
  preview_url: string;
  storage_path?: string;
  caption?: string;
}

export interface GarmentItem {
  id: string;
  garment_type: string;
  quantity: number;
  design_style: string;
  fabric_description: string;
  unit_price: number;
  notes: string;
  references: DesignReferenceItem[];
}

export interface CustomMeasurementField {
  label: string;
  value: string;
}

export interface GarmentMeasurementEntry {
  garment_id: string;
  garment_type: string;
  measurements: Record<string, string>;
  custom_fields: CustomMeasurementField[];
  notes: string;
}

export interface MaterialAllocationItem {
  id: string;
  garment_id: string;
  inventory_item_id?: string;
  material_name: string;
  quantity: number;
  unit: string;
  allocation_status: "planned" | "allocated";
  is_custom: boolean;
}

export interface BookingWizardState {
  booking_id?: string;
  booking_code?: string;
  customer: CustomerInput;
  booking_type: BookingType;
  garments: GarmentItem[];
  measurements: GarmentMeasurementEntry[];
  materials: MaterialAllocationItem[];
  discount: number;
  advance_paid: number;
  payment_method: "cash" | "upi" | "card" | "bank_transfer";
  promised_delivery_date: string;
}

export const GARMENT_MEASUREMENT_FIELDS: Record<string, string[]> = {
  Sherwani: ["Chest", "Waist", "Shoulder", "Sleeve Length", "Sherwani Length", "Collar", "Hip"],
  "Bridal Lehenga": ["Waist", "Hip", "Lehenga Length", "Blouse Bust", "Blouse Waist", "Shoulder", "Armhole"],
  "Kurta Pajama": ["Chest", "Waist", "Shoulder", "Sleeve Length", "Kurta Length", "Pajama Length"],
  Blouse: ["Bust", "Under Bust", "Shoulder", "Sleeve Length", "Blouse Length", "Front Neck", "Back Neck"],
  Gown: ["Bust", "Waist", "Hip", "Shoulder", "Sleeve Length", "Full Length"],
  "Indo-Western": ["Chest", "Waist", "Shoulder", "Sleeve Length", "Top Length", "Trouser Length"],
};

export const DEFAULT_GARMENT_TYPES = [
  "Sherwani",
  "Bridal Lehenga",
  "Kurta Pajama",
  "Blouse",
  "Gown",
  "Indo-Western",
  "Saree Draping",
];

export const DESIGN_STYLES = [
  "Golden Embroidery",
  "Zardozi Handwork",
  "Dabka & Pearl Work",
  "Minimalist Raw Silk",
  "Royal Velvet Couture",
  "Custom Sketch / Client Reference",
];
