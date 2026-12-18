import { ErpShell } from "@/components/erp/ErpShell";
import { BookingWizard } from "@/components/erp/booking-wizard/BookingWizard";

export default function NewBookingPage() {
  return (
    <ErpShell title="New Booking">
      <BookingWizard />
    </ErpShell>
  );
}
