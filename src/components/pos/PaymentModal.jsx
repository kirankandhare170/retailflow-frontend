
import { useEffect, useState } from "react";
import { Banknote, CreditCard, Smartphone, Wallet } from "lucide-react";

import Modal from "../common/Modal";
import Button from "../common/Button";
import Select from "../common/Select";
import Input from "../common/Input";

import { formatCurrency } from "../../utils/currency";

const paymentOptions = [
  { value: "CASH", label: "Cash" },
  { value: "UPI", label: "UPI" },
  { value: "CARD", label: "Card" },
  { value: "BANK_TRANSFER", label: "Bank Transfer" }
];

function PaymentModal({
  isOpen,
  onClose,
  totalAmount = 0,
  onPaymentComplete,
  loading = false
}) {
  const [paymentMethod, setPaymentMethod] = useState("CASH");
  const [amountReceived, setAmountReceived] = useState("");

  const total = Number(totalAmount) || 0;
  const received = Number(amountReceived) || 0;
  const change = Math.max(0, received - total);
  const remaining = Math.max(0, total - received);

  useEffect(() => {
    if (isOpen) {
      setPaymentMethod("CASH");
      setAmountReceived(String(total));
    }
  }, [isOpen, total]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (received < total) return;

    onPaymentComplete?.({
      paymentMethod,
      amountReceived: received,
      change
    });
  };

  const paymentIcons = {
    CASH: Banknote,
    UPI: Smartphone,
    CARD: CreditCard,
    BANK_TRANSFER: Wallet
  };

  const PaymentIcon = paymentIcons[paymentMethod];

  return (
    <Modal
      isOpen={isOpen}
      onClose={loading ? undefined : onClose}
      title="Complete Payment"
      size="md"
      closeOnOverlay={!loading}
    >
      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Total amount */}
        <div className="rounded-xl bg-blue-50 p-5 text-center">
          <p className="text-sm text-blue-700">
            Total Payable
          </p>

          <h2 className="mt-2 text-3xl font-bold text-blue-900">
            {formatCurrency(total)}
          </h2>
        </div>

        {/* Payment method */}
        <Select
          label="Payment Method"
          value={paymentMethod}
          onChange={setPaymentMethod}
          options={paymentOptions}
          required
        />

        {/* Selected payment icon */}
        <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-3">
          <div className="rounded-lg bg-gray-100 p-3">
            <PaymentIcon size={22} className="text-gray-700" />
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-800">
              {paymentOptions.find(
                (option) => option.value === paymentMethod
              )?.label}
            </p>

            <p className="text-xs text-gray-500">
              Selected payment method
            </p>
          </div>
        </div>

        {/* Amount received */}
        <Input
          label="Amount Received (₹)"
          type="number"
          min="0"
          step="0.01"
          value={amountReceived}
          onChange={setAmountReceived}
          placeholder="Enter amount received"
          required
        />

        {/* Remaining / change */}
        <div className="rounded-xl bg-gray-50 p-4">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Remaining Amount</span>
            <span className="font-semibold">
              {formatCurrency(remaining)}
            </span>
          </div>

          <div className="mt-3 flex justify-between text-sm text-gray-600">
            <span>Change to Return</span>
            <span className="font-semibold text-green-600">
              {formatCurrency(change)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            type="button"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            loading={loading}
            disabled={loading || total <= 0 || received < total}
          >
            Confirm Payment
          </Button>
        </div>

      </form>
    </Modal>
  );
}

export default PaymentModal;
