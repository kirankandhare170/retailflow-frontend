
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatCurrency } from "../../utils/currency";

function CartItem({
  item,
  onQuantityChange,
  onRemove
}) {
  const quantity = Number(item.quantity) || 0;
  const price = Number(item.sellingPrice ?? item.price) || 0;
  const total = price * quantity;

  return (
    <div className="flex items-center gap-3 border-b border-gray-100 py-4">

      {/* Product information */}
      <div className="min-w-0 flex-1">
        <h4 className="truncate text-sm font-semibold text-gray-800">
          {item.name}
        </h4>

        <p className="mt-1 text-xs text-gray-500">
          {formatCurrency(price)} per unit
        </p>

        <p className="mt-1 text-sm font-semibold text-gray-800">
          {formatCurrency(total)}
        </p>
      </div>

      {/* Quantity controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onQuantityChange?.(item.id, quantity - 1)}
          disabled={quantity <= 1}
          aria-label="Decrease quantity"
          className="
            flex h-8 w-8 items-center justify-center
            rounded-lg border border-gray-200
            text-gray-600 hover:bg-gray-100
            disabled:cursor-not-allowed disabled:opacity-40
          "
        >
          <Minus size={14} />
        </button>

        <span className="min-w-6 text-center text-sm font-semibold">
          {quantity}
        </span>

        <button
          type="button"
          onClick={() => onQuantityChange?.(item.id, quantity + 1)}
          aria-label="Increase quantity"
          className="
            flex h-8 w-8 items-center justify-center
            rounded-lg border border-gray-200
            text-gray-600 hover:bg-gray-100
          "
        >
          <Plus size={14} />
        </button>
      </div>

      {/* Remove item */}
      <button
        type="button"
        onClick={() => onRemove?.(item.id)}
        aria-label={`Remove ${item.name}`}
        className="
          rounded-lg p-2 text-gray-400
          transition hover:bg-red-50 hover:text-red-600
        "
      >
        <Trash2 size={17} />
      </button>

    </div>
  );
}

export default CartItem;
