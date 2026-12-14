
import { useNavigate } from "react-router-dom";
import { ArrowLeft, PackagePlus } from "lucide-react";

import productService from "../../services/productService";
import ProductForm from "../../components/products/ProductForm";
import Button from "../../components/common/Button";

function AddProductPage() {
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      await productService.createProduct(formData);
    } catch (error) {
      alert(error.response?.data?.message || "Unable to save the product.");
      return;
    }

    navigate("/app/products");
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <PackagePlus className="text-blue-600" size={25} />
            <h1 className="text-2xl font-bold text-gray-900">
              Add New Product
            </h1>
          </div>

          <p className="mt-2 text-sm text-gray-500">
            Add product details, pricing and opening stock.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => navigate("/app/products")}
        >
          <ArrowLeft size={17} className="mr-2" />
          Back to Products
        </Button>
      </div>

      {/* Product Form */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-7">
        <ProductForm
          onSubmit={handleSubmit}
          onCancel={() => navigate("/app/products")}
        />
      </div>
    </div>
  );
}

export default AddProductPage;
