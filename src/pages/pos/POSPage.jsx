
import { useEffect, useMemo, useState } from "react";
import { ReceiptText } from "lucide-react";

import ProductSearch from "../../components/pos/ProductSearch";
import ProductGrid from "../../components/pos/ProductGrid";
import Cart from "../../components/pos/Cart";
import PaymentModal from "../../components/pos/PaymentModal";

import apiClient from "../../services/apiClient";
import salesService from "../../services/salesService";
import customerService from "../../services/customerService";
import { payWithRazorpay } from "../../utils/razorpay";
import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../utils/currency";

function POSPage() {
  const {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    totals
  } = useCart();

  const [search, setSearch] = useState("");
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [notice, setNotice] = useState("");

  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState("");

  const loadProducts = async () => {
    try {
      const { data } = await apiClient.get("/products");
      setProducts(data.filter((p) => p.active).map((p) => ({ ...p, price: p.sellingPrice })));
    } catch {
      setNotice("Unable to load products.");
    }
  };

  useEffect(() => {
    loadProducts();
    customerService.getCustomers().then(setCustomers).catch(() => setCustomers([]));
  }, []);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return products;

    return products.filter((product) =>
      [
        product.name,
        product.sku,
        product.barcode
      ].some((value) => value?.toLowerCase().includes(query))
    );
  }, [search, products]);

  const handleBarcodeScan = (barcode) => {
    const product = products.find(
      (item) => item.barcode === barcode || item.sku === barcode
    );

    if (!product) {
      setNotice("Product not found. Check the barcode or SKU.");
      return;
    }

    if (product.stock <= 0) {
      setNotice("This product is out of stock.");
      return;
    }

    addToCart(product);
    setSearch("");
    setNotice(`${product.name} added to cart.`);
  };

  const handleAddToCart = (product) => {
    const cartItem = cartItems.find(
      (item) => item.id === product.id
    );

    if (cartItem && cartItem.quantity >= product.stock) {
      setNotice("Available stock limit reached.");
      return;
    }

    addToCart(product);
    setNotice(`${product.name} added to cart.`);
  };

  const handleQuantityChange = (productId, quantity) => {
    const product = products.find(
      (item) => item.id === productId
    );

    if (quantity > (product?.stock ?? 0)) {
      setNotice("Available stock limit reached.");
      return;
    }

    updateQuantity(productId, quantity);
  };

  const handlePayment = async ({ paymentMethod }) => {
    setPaymentLoading(true);
    setNotice("");
    try {
      const { sale, keyId } = await salesService.createSale({
        paymentMethod,
        customerId: selectedCustomerId ? Number(selectedCustomerId) : null,
        items: cartItems.map((i) => ({ productId: i.id, quantity: i.quantity }))
      });
      if (sale.status === "PENDING") {
        setPaymentOpen(false);
        await payWithRazorpay(sale, keyId);
      }
      setNotice(`Sale #${sale.id} completed.`);
      clearCart();
      setPaymentOpen(false);
    } catch (error) {
      setNotice(error.response?.data?.message || error.message || "Unable to complete the sale.");
    } finally {
      setPaymentLoading(false);
      loadProducts();
    }
  };

  return (
    <div className="space-y-5">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Point of Sale
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Search products and create a customer bill.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700">
          <ReceiptText size={18} />
          New Sale
        </div>
      </div>

      {/* Notice */}
      {notice && (
        <div
          role="status"
          className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-700"
        >
          {notice}
        </div>
      )}

      <div className="max-w-sm rounded-xl border border-gray-200 bg-white p-3">
        <label htmlFor="pos-customer" className="mb-1 block text-sm font-medium text-gray-700">Customer (optional)</label>
        <select id="pos-customer" value={selectedCustomerId} onChange={(event) => setSelectedCustomerId(event.target.value)} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
          <option value="">Walk-in customer</option>
          {customers.filter((customer) => customer.active).map((customer) => <option key={customer.id} value={customer.id}>{customer.name} — {customer.phone}</option>)}
        </select>
      </div>

      {/* POS layout */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* Products section */}
        <section className="space-y-4 xl:col-span-2">
          <ProductSearch
            onSearch={setSearch}
            onBarcodeScan={handleBarcodeScan}
          />

          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-800">
              Available Products
            </h2>

            <span className="text-sm text-gray-500">
              {filteredProducts.length} products
            </span>
          </div>

          <ProductGrid
            products={filteredProducts}
            onAddToCart={handleAddToCart}
          />
        </section>

        {/* Cart section */}
        <section className="min-h-[500px]">
          <Cart
            items={cartItems}
            totals={totals}
            onQuantityChange={handleQuantityChange}
            onRemove={removeFromCart}
            onClear={clearCart}
            onCheckout={() => setPaymentOpen(true)}
          />
        </section>
      </div>

      {/* Payment modal */}
      <PaymentModal
        isOpen={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        totalAmount={totals.grandTotal}
        onPaymentComplete={handlePayment}
        loading={paymentLoading}
      />
    </div>
  );
}

export default POSPage;
