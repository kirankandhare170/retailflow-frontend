import productService from "../../services/productService";

import { useEffect, useMemo, useState } from "react";
import { Plus, Package } from "lucide-react";

import Button from "../../components/common/Button";
import Modal from "../../components/common/Modal";
import ConfirmDialog from "../../components/common/ConfirmDialog";

import ProductForm from "../../components/products/ProductForm";
import ProductTable from "../../components/products/ProductTable";
import ProductFilters from "../../components/products/ProductFilters";

// Temporary sample data.
// Later, products will be loaded from Spring Boot API.
function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    category: "ALL",
    stockStatus: "ALL",
    status: "ALL"
  });

  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingProduct, setDeletingProduct] = useState(null);

  const load = async () => {
    try {
      setProducts(await productService.getProducts());
    } catch (error) {
      alert(error.response?.data?.message || "Request failed.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const search = filters.search.trim().toLowerCase();

      const matchesSearch =
        !search ||
        product.name.toLowerCase().includes(search) ||
        product.sku.toLowerCase().includes(search) ||
        (product.barcode || "").toLowerCase().includes(search);

      const matchesCategory =
        filters.category === "ALL" ||
        product.category === filters.category;

      const matchesStock =
        filters.stockStatus === "ALL" ||
        (filters.stockStatus === "IN_STOCK" && product.stock > 0) ||
        (filters.stockStatus === "LOW_STOCK" &&
          product.stock > 0 &&
          product.stock <= product.minimumStock) ||
        (filters.stockStatus === "OUT_OF_STOCK" &&
          product.stock <= 0);

      const matchesStatus =
        filters.status === "ALL" ||
        (filters.status === "ACTIVE" && product.active) ||
        (filters.status === "INACTIVE" && !product.active);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStock &&
        matchesStatus
      );
    });
  }, [products, filters]);

  const openAddForm = () => {
    setEditingProduct(null);
    setFormOpen(true);
  };

  const openEditForm = (product) => {
    setEditingProduct({ ...product, openingStock: product.stock });
    setFormOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingProduct) {
        await productService.updateProduct(editingProduct.id, formData);
      } else {
        await productService.createProduct(formData);
      }
      await load();
      setFormOpen(false);
      setEditingProduct(null);
    } catch (error) {
      alert(error.response?.data?.message || "Request failed.");
    }
  };

  const openDeleteDialog = (product) => {
    setDeletingProduct(product);
    setDeleteOpen(true);
  };

  const handleDelete = () => {
    if (!deletingProduct) return;

    productService
      .deleteProduct(deletingProduct.id)
      .then(load)
      .catch((error) => alert(error.response?.data?.message || "Request failed."));
    setDeleteOpen(false);
    setDeletingProduct(null);
  };

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Products
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your products, prices and stock details.
          </p>
        </div>

        <Button
          icon={<Plus size={18} />}
          onClick={openAddForm}
        >
          Add Product
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-3">
            <Package className="text-blue-600" size={22} />

            <div>
              <p className="text-sm text-gray-500">
                Total Products
              </p>

              <p className="text-xl font-bold text-gray-900">
                {products.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-sm text-gray-500">
            Active Products
          </p>

          <p className="mt-1 text-xl font-bold text-green-600">
            {products.filter((product) => product.active).length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-sm text-gray-500">
            Low / Out of Stock
          </p>

          <p className="mt-1 text-xl font-bold text-orange-600">
            {products.filter(
              (product) =>
                product.stock <= product.minimumStock
            ).length}
          </p>
        </div>
      </div>

      {/* Filters */}
      <ProductFilters onFilterChange={setFilters} />

      {/* Product table */}
      <ProductTable
        products={filteredProducts}
        onEdit={openEditForm}
        onDelete={openDeleteDialog}
      />

      {/* Add / Edit modal */}
      <Modal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingProduct ? "Edit Product" : "Add New Product"}
        size="lg"
      >
        <ProductForm
          initialData={editingProduct}
          onSubmit={handleFormSubmit}
          onCancel={() => setFormOpen(false)}
        />
      </Modal>

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDelete}
        title="Deactivate Product?"
        message={`Are you sure you want to deactivate ${deletingProduct?.name || "this product"}?`}
        confirmText="Deactivate"
        variant="danger"
      />

    </div>
  );
}

export default ProductsPage;
