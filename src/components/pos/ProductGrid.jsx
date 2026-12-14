
import { Package, ShoppingCart } from "lucide-react";
import { formatCurrency } from "../../utils/currency";
import EmptyState from "../common/EmptyState";
import LoadingSpinner from "../common/LoadingSpinner";

function ProductGrid({
  products = [],
  onAddToCart,
  loading = false
}) {
  if (loading) {
    return <LoadingSpinner text="Loading products..." />;
  }

  if (!products.length) {
    return (
      <EmptyState
        icon={Package}
        title="No products found"
        description="Try another search or change your filters."
      />
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

      {products.map((product) => {
        const outOfStock = Number(product.stock) <= 0;

        return (
          <button
            key={product.id}
            type="button"
            disabled={outOfStock}
            onClick={() => onAddToCart?.(product)}
            className={`
              group flex min-h-40 flex-col rounded-xl
              border border-gray-200 bg-white p-4 text-left
              transition
              ${
                outOfStock
                  ? "cursor-not-allowed opacity-50"
                  : "hover:border-blue-400 hover:shadow-md"
              }
            `}
          >
            {/* Product icon */}
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <Package size={22} />
            </div>

            {/* Product name */}
            <h3 className="line-clamp-2 text-sm font-semibold text-gray-800">
              {product.name}
            </h3>

            {/* SKU */}
            <p className="mt-1 text-xs text-gray-400">
              SKU: {product.sku || "-"}
            </p>

            {/* Price and stock */}
            <div className="mt-auto flex w-full items-end justify-between gap-2 pt-4">
              <div>
                <p className="text-sm font-bold text-blue-700">
                  {formatCurrency(product.sellingPrice)}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Stock: {product.stock ?? 0}
                </p>
              </div>

              <div className="rounded-lg bg-blue-50 p-2 text-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                <ShoppingCart size={17} />
              </div>
            </div>

            {outOfStock && (
              <span className="mt-2 text-xs font-medium text-red-600">
                Out of stock
              </span>
            )}
          </button>
        );
      })}

    </div>
  );
}

export default ProductGrid;
