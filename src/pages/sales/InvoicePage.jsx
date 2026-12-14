import { useEffect, useState, useMemo } from "react";
import salesService from "../../services/salesService";

import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Printer,
  Download,
  Store,
  CheckCircle
} from "lucide-react";

import Button from "../../components/common/Button";
import { formatCurrency } from "../../utils/currency";
import { formatDate } from "../../utils/date";

const emptyInvoice = { business: {}, customer: {}, items: [] };

function InvoicePage() {
  const { id } = useParams();

  const [invoice, setInvoice] = useState(emptyInvoice);

  useEffect(() => {
    salesService
      .getInvoice(id)
      .then(setInvoice)
      .catch(() => alert("Unable to load the invoice."));
  }, [id]);

  const totals = useMemo(() => {
    const subtotal = invoice.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const gst = invoice.items.reduce(
      (sum, item) =>
        sum +
        (item.price * item.quantity * item.gstRate) / 100,
      0
    );

    return {
      subtotal,
      gst,
      grandTotal: subtotal + gst
    };
  }, [invoice]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="space-y-6">

      {/* Page actions */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center print:hidden">

        <div>
          <Link
            to="/app/sales"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Back to Sales
          </Link>

          <h1 className="text-2xl font-bold text-gray-900">
            Invoice Details
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Invoice reference: {invoice.invoiceNumber}
          </p>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            icon={<Download size={17} />}
            onClick={handleDownload}
          >
            Download
          </Button>

          <Button
            icon={<Printer size={17} />}
            onClick={handlePrint}
          >
            Print Invoice
          </Button>
        </div>

      </div>

      {/* Invoice */}
      <div
        id="invoice-content"
        className="mx-auto max-w-4xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10 print:max-w-none print:border-0 print:p-0 print:shadow-none"
      >

        {/* Invoice header */}
        <div className="flex flex-col justify-between gap-6 border-b border-gray-200 pb-8 sm:flex-row">

          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-lg bg-blue-600 p-3 text-white">
                <Store size={25} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {invoice.business.name}
                </h2>
                <p className="text-xs text-gray-500">
                  Retail Store Invoice
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-600">
              {invoice.business.address}
            </p>

            <p className="mt-1 text-sm text-gray-600">
              Phone: {invoice.business.phone}
            </p>

            <p className="mt-1 text-sm text-gray-600">
              GSTIN: {invoice.business.gstin}
            </p>
          </div>

          <div className="sm:text-right">
            <h1 className="text-3xl font-bold uppercase tracking-wider text-blue-600">
              Tax Invoice
            </h1>

            <p className="mt-3 text-sm text-gray-500">
              Invoice Number
            </p>

            <p className="font-bold text-gray-900">
              {invoice.invoiceNumber}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Invoice Date
            </p>

            <p className="font-semibold text-gray-900">
              {formatDate(invoice.date)}
            </p>

            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
              <CheckCircle size={14} />
              {invoice.paymentStatus}
            </div>
          </div>

        </div>

        {/* Customer details */}
        <div className="grid grid-cols-1 gap-6 border-b border-gray-200 py-7 sm:grid-cols-2">

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
              Bill To
            </h3>

            <p className="font-semibold text-gray-900">
              {invoice.customer.name}
            </p>

            <p className="mt-1 text-sm text-gray-600">
              {invoice.customer.address}
            </p>

            <p className="mt-1 text-sm text-gray-600">
              Phone: {invoice.customer.phone}
            </p>

            {invoice.customer.gstin && (
              <p className="mt-1 text-sm text-gray-600">
                GSTIN: {invoice.customer.gstin}
              </p>
            )}
          </div>

          <div className="sm:text-right">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
              Payment Information
            </h3>

            <p className="text-sm text-gray-600">
              Payment Method:{" "}
              <span className="font-semibold text-gray-900">
                {invoice.paymentMethod}
              </span>
            </p>

            <p className="mt-2 text-sm text-gray-600">
              Payment Status:{" "}
              <span className="font-semibold text-green-700">
                {invoice.paymentStatus}
              </span>
            </p>
          </div>

        </div>

        {/* Product table */}
        <div className="overflow-x-auto py-7">
          <table className="w-full min-w-[600px] text-left text-sm">

            <thead>
              <tr className="border-b-2 border-gray-200 text-xs uppercase tracking-wider text-gray-500">
                <th className="pb-4 pr-4">Product</th>
                <th className="pb-4 px-3 text-center">Qty</th>
                <th className="pb-4 px-3 text-right">Price</th>
                <th className="pb-4 px-3 text-right">GST %</th>
                <th className="pb-4 pl-3 text-right">Total</th>
              </tr>
            </thead>

            <tbody>
              {invoice.items.map((item) => {
                const itemSubtotal = item.price * item.quantity;
                const itemGST = itemSubtotal * item.gstRate / 100;

                return (
                  <tr
                    key={item.id}
                    className="border-b border-gray-100"
                  >
                    <td className="py-4 pr-4">
                      <p className="font-semibold text-gray-900">
                        {item.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        SKU: {item.sku}
                      </p>
                    </td>

                    <td className="px-3 py-4 text-center">
                      {item.quantity}
                    </td>

                    <td className="px-3 py-4 text-right">
                      {formatCurrency(item.price)}
                    </td>

                    <td className="px-3 py-4 text-right">
                      {item.gstRate}%
                    </td>

                    <td className="py-4 pl-3 text-right font-semibold">
                      {formatCurrency(itemSubtotal + itemGST)}
                    </td>
                  </tr>
                );
              })}
            </tbody>

          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end border-t border-gray-200 pt-6">
          <div className="w-full max-w-sm space-y-3">

            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>{formatCurrency(totals.subtotal)}</span>
            </div>

            <div className="flex justify-between text-sm text-gray-600">
              <span>Total GST</span>
              <span>{formatCurrency(totals.gst)}</span>
            </div>

            <div className="flex justify-between border-t border-gray-200 pt-4 text-lg font-bold text-gray-900">
              <span>Grand Total</span>
              <span>{formatCurrency(totals.grandTotal)}</span>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 border-t border-gray-200 pt-6 text-center">
          <p className="font-semibold text-gray-800">
            Thank you for shopping with us!
          </p>

          <p className="mt-2 text-xs text-gray-400">
            This is a computer-generated invoice.
          </p>
        </div>

      </div>

      <style>{`
        @media print {
          body {
            background: white !important;
          }

          @page {
            size: A4;
            margin: 15mm;
          }

          #invoice-content {
            width: 100%;
          }
        }
      `}</style>

    </div>
  );
}

export default InvoicePage;
