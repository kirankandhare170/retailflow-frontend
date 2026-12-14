
import { ShoppingCart, Trash2 } from "lucide-react";

import CartItem from "./CartItem";
import Button from "../common/Button";
import { formatCurrency } from "../../utils/currency";

function Cart({
  items = [],
  totals,
  onQuantityChange,
  onRemove,
  onClear,
  onCheckout
}) {
  const subtotal =
    totals?.subtotal ??
    items.reduce(
      (total, item) =>
        total + Number(item.sellingPrice ?? item.price ?? 0) * item.quantity,
      0
    );

  const gst =
    totals?.gst ??
    items.reduce(
      (total, item) =>
        total +
        (
          Number(item.sellingPrice ?? item.price ?? 0) *
          item.quantity *
          (Number(item.gstRate) || 0)
        ) / 100,
      0
    );

  const grandTotal = totals?.grandTotal ?? subtotal + gst;

  const totalItems = items.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  return (
    <div className="flex h-full flex-col rounded-xl border border-gray-200 bg-white">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 p-4">
        <div className="flex items-center gap-2">
          <ShoppingCart size={20} className="text-blue-600" />

          <h2 className="font-semibold text-gray-800">
            Current Order
          </h2>

          <span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700">
            {totalItems}
          </span>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700"
          >
            <Trash2 size={14} />
            Clear
          </button>
        )}
      </div>

      {/* Cart items */}
      <div className="min-h-40 flex-1 overflow-y-auto px-4">
        {items.length === 0 ? (
          <div className="flex h-full min-h-48 flex-col items-center justify-center text-center">
            <ShoppingCart size={36} className="mb-3 text-gray-300" />

            <p className="text-sm font-medium text-gray-600">
              Your cart is empty
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Select products to start billing.
            </p>
          </div>
        ) : (
          items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onQuantityChange={onQuantityChange}
              onRemove={onRemove}
            />
          ))
        )}
      </div>

      {/* Bill summary */}
      <div className="border-t border-gray-100 p-4">
        <div className="space-y-3 text-sm">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>

          <div className="flex justify-between text-gray-600">
            <span>GST (estimated)</span>
            <span>{formatCurrency(gst)}</span>
          </div>

          <div className="flex justify-between border-t border-dashed border-gray-200 pt-3 text-base font-bold text-gray-900">
            <span>Grand Total</span>
            <span>{formatCurrency(grandTotal)}</span>
          </div>
        </div>

        <Button
          fullWidth
          className="mt-5"
          disabled={items.length === 0}
          onClick={onCheckout}
        >
          Proceed to Payment
        </Button>
      </div>
    </div>
  );
}

export default Cart;
