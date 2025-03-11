import InvoiceHeader from "@/app/ui/dashboard/invoices/invoices-header";
import InvoiceList from "@/app/ui/dashboard/invoices/invoices-list";

export default function Page() {
  return (
    <div>
      <InvoiceHeader />
      <InvoiceList />
    </div>
  );
}
