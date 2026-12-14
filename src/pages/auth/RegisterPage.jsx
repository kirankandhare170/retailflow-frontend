
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Store,
  UserPlus,
  ArrowLeft
} from "lucide-react";

import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import authService from "../../services/authService";

function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: "",
    tenantSlug: "",
    ownerName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: ""
    }));

    setServerError("");
  };

  const generateSlug = (companyName) => {
    return companyName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  };

  const handleCompanyNameChange = (value) => {
    handleChange("companyName", value);
    handleChange("tenantSlug", generateSlug(value));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company name is required.";
    }

    if (!formData.tenantSlug.trim()) {
      newErrors.tenantSlug = "Company slug is required.";
    } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(formData.tenantSlug)) {
      newErrors.tenantSlug = "Use lowercase letters, numbers and hyphens.";
    }

    if (!formData.ownerName.trim()) {
      newErrors.ownerName = "Owner name is required.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }

    if (formData.password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters.";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setServerError("");

    try {
      await authService.register(formData);
      navigate("/login", { state: { registered: true, tenantSlug: formData.tenantSlug, email: formData.email } });
    } catch (error) {
      setServerError(error.response?.data?.message || error.message || "Unable to register. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-10">

      <div className="mx-auto max-w-xl">

        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Store size={28} />
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Create Your Business Account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Start managing your retail business with RetailFlow POS.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

          {serverError && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm text-blue-700"
            >
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <h2 className="mb-4 text-sm font-semibold text-gray-900">
                Business Information
              </h2>

              <div className="space-y-4">
                <Input
                  label="Company Name"
                  placeholder="ABC Retail Store"
                  value={formData.companyName}
                  onChange={handleCompanyNameChange}
                  error={errors.companyName}
                  required
                />

                <Input
                  label="Company Slug"
                  placeholder="abc-retail-store"
                  value={formData.tenantSlug}
                  onChange={(value) => handleChange("tenantSlug", value)}
                  error={errors.tenantSlug}
                  required
                />

                <p className="-mt-2 text-xs text-gray-400">
                  This unique slug identifies your company when employees log in.
                </p>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-5">
              <h2 className="mb-4 text-sm font-semibold text-gray-900">
                Owner Information
              </h2>

              <div className="space-y-4">
                <Input
                  label="Owner Full Name"
                  placeholder="Your full name"
                  value={formData.ownerName}
                  onChange={(value) => handleChange("ownerName", value)}
                  error={errors.ownerName}
                  required
                />

                <Input
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(value) => handleChange("email", value)}
                  error={errors.email}
                  required
                />

                <Input
                  label="Mobile Number"
                  type="tel"
                  placeholder="9876543210"
                  value={formData.phone}
                  onChange={(value) =>
                    handleChange("phone", value.replace(/\D/g, "").slice(0, 10))
                  }
                  error={errors.phone}
                  required
                />

                <Input
                  label="Password"
                  type="password"
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={(value) => handleChange("password", value)}
                  error={errors.password}
                  required
                />

                <Input
                  label="Confirm Password"
                  type="password"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={(value) => handleChange("confirmPassword", value)}
                  error={errors.confirmPassword}
                  required
                />
              </div>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                fullWidth
                loading={loading}
                icon={<UserPlus size={18} />}
              >
                Create Business Account
              </Button>
            </div>

          </form>

          <div className="mt-6 border-t border-gray-100 pt-5 text-center">
            <p className="text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-blue-600 hover:text-blue-700"
              >
                Login
              </Link>
            </p>
          </div>

        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          By creating an account, you agree to our Terms and Privacy Policy.
        </p>

      </div>
    </div>
  );
}

export default RegisterPage;
