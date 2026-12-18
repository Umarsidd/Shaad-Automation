import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import bwipjs from "bwip-js";
import QRCode from "qrcode";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function GET(
  _request: Request,
  context: { params: Promise<{ orderId: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase not configured" },
      { status: 503 }
    );
  }

  const { orderId } = await context.params;
  const supabase = await createClient();

  const { data: order, error } = await supabase
    .from("orders")
    .select(
      "*, customer:customers(*), booking:bookings(*, garments:booking_garments(*))"
    )
    .eq("id", orderId)
    .single();

  if (error || !order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]); // A4
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const burgundy = rgb(0.314, 0.063, 0.122);
  const gold = rgb(0.761, 0.604, 0.345);
  const darkWine = rgb(0.161, 0.094, 0.125);
  const muted = rgb(0.43, 0.34, 0.37);

  // Header Banner
  page.drawRectangle({
    x: 0,
    y: 742,
    width: 595,
    height: 100,
    color: burgundy,
  });

  page.drawText("DESIGNER SHAAD", {
    x: 42,
    y: 796,
    size: 24,
    font: fontBold,
    color: rgb(0.973, 0.953, 0.918),
  });

  page.drawText("Crafted for Your Most Beautiful Moments", {
    x: 42,
    y: 774,
    size: 10,
    font: fontRegular,
    color: gold,
  });

  page.drawText(`INVOICE: ${order.order_number}`, {
    x: 380,
    y: 796,
    size: 13,
    font: fontBold,
    color: gold,
  });

  page.drawText(`Date: ${new Date(order.created_at).toLocaleDateString("en-IN")}`, {
    x: 380,
    y: 774,
    size: 10,
    font: fontRegular,
    color: rgb(0.973, 0.953, 0.918),
  });

  // Customer Details
  const customer = order.customer as {
    full_name?: string;
    whatsapp_number?: string;
    location?: string;
  } | null;
  const booking = order.booking as {
    total_amount?: number;
    advance_paid?: number;
    balance_due?: number;
    discount?: number;
    payment_method?: string;
    promised_delivery_date?: string;
    garments?: Array<{
      garment_type: string;
      quantity: number;
      design_style?: string;
      unit_price: number;
    }>;
  } | null;

  page.drawText("BILLED TO:", {
    x: 42,
    y: 705,
    size: 10,
    font: fontBold,
    color: burgundy,
  });
  page.drawText(customer?.full_name || "Valued Client", {
    x: 42,
    y: 688,
    size: 13,
    font: fontBold,
    color: darkWine,
  });
  page.drawText(`WhatsApp: ${customer?.whatsapp_number || "-"}`, {
    x: 42,
    y: 670,
    size: 10,
    font: fontRegular,
    color: muted,
  });
  page.drawText(`Location: ${customer?.location || "-"}`, {
    x: 42,
    y: 654,
    size: 10,
    font: fontRegular,
    color: muted,
  });

  page.drawText(
    `Promised Delivery: ${booking?.promised_delivery_date || "TBD"}`,
    {
      x: 350,
      y: 688,
      size: 10,
      font: fontBold,
      color: darkWine,
    }
  );
  page.drawText(
    `Payment Method: ${(booking?.payment_method || "UPI").toUpperCase()}`,
    {
      x: 350,
      y: 670,
      size: 10,
      font: fontRegular,
      color: muted,
    }
  );

  // Table Header
  let y = 610;
  page.drawRectangle({
    x: 42,
    y: y - 6,
    width: 511,
    height: 24,
    color: rgb(0.973, 0.953, 0.918),
  });
  page.drawText("GARMENT & STYLE", { x: 50, y, size: 9, font: fontBold, color: burgundy });
  page.drawText("QTY", { x: 340, y, size: 9, font: fontBold, color: burgundy });
  page.drawText("RATE (INR)", { x: 400, y, size: 9, font: fontBold, color: burgundy });
  page.drawText("AMOUNT", { x: 485, y, size: 9, font: fontBold, color: burgundy });

  y -= 28;
  for (const g of booking?.garments || []) {
    const lineTotal = (g.unit_price || 0) * (g.quantity || 1);
    page.drawText(`${g.garment_type} — ${g.design_style || "Custom"}`, {
      x: 50,
      y,
      size: 10,
      font: fontRegular,
      color: darkWine,
    });
    page.drawText(String(g.quantity || 1), {
      x: 345,
      y,
      size: 10,
      font: fontRegular,
      color: darkWine,
    });
    page.drawText(String(g.unit_price || 0), {
      x: 405,
      y,
      size: 10,
      font: fontRegular,
      color: darkWine,
    });
    page.drawText(String(lineTotal), {
      x: 485,
      y,
      size: 10,
      font: fontBold,
      color: darkWine,
    });
    y -= 22;
  }

  // Totals
  y -= 16;
  page.drawLine({
    start: { x: 340, y: y + 12 },
    end: { x: 553, y: y + 12 },
    thickness: 1,
    color: gold,
  });

  const summaryRows = [
    ["Discount:", `INR ${booking?.discount || 0}`],
    ["Total Amount:", `INR ${booking?.total_amount || 0}`],
    ["Advance Paid:", `INR ${booking?.advance_paid || 0}`],
    ["Balance Due:", `INR ${booking?.balance_due || 0}`],
  ];

  for (const [label, val] of summaryRows) {
    page.drawText(label, { x: 350, y, size: 10, font: fontBold, color: muted });
    page.drawText(val, { x: 470, y, size: 10, font: fontBold, color: burgundy });
    y -= 18;
  }

  // Code128 Barcode + QR Code
  try {
    const barcodePng = await bwipjs.toBuffer({
      bcid: "code128",
      text: order.order_number,
      scale: 2,
      height: 10,
      includetext: true,
      textxalign: "center",
    });
    const barcodeImg = await pdfDoc.embedPng(barcodePng);
    page.drawImage(barcodeImg, { x: 42, y: 72, width: 190, height: 48 });

    const qrDataUrl = await QRCode.toDataURL(
      `${process.env.NEXT_PUBLIC_APP_URL || "https://designershaad.com"}/erp/orders?q=${order.order_number}`
    );
    const qrBase64 = qrDataUrl.split(",")[1];
    const qrImg = await pdfDoc.embedPng(Buffer.from(qrBase64, "base64"));
    page.drawImage(qrImg, { x: 470, y: 65, width: 82, height: 82 });
  } catch {
    // Graceful fallback if barcode/QR rendering fails
  }

  page.drawText(
    "Thank you for choosing DESIGNER SHAAD. Alterations complimentary within 14 days of delivery.",
    { x: 42, y: 40, size: 8.5, font: fontRegular, color: muted }
  );

  const pdfBytes = await pdfDoc.save();
  return new NextResponse(Buffer.from(pdfBytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${order.order_number}.pdf"`,
    },
  });
}
