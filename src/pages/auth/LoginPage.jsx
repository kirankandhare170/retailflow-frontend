
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Store, ArrowRight, LogIn } from "lucide-react";

import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { useAuth } from "../../context/AuthContext";
import { useTenant } from "../../context/TenantContext";
import authService from "../../services/authService";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { selectTenant } = useTenant();

  const [formData, setFormData] = useState({
    tenantSlug: "",
    email: "",
    password: ""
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

  const validateForm = () => {
    const newErrors = {};

    if (!formData.tenantSlug.trim()) {
      newErrors.tenantSlug = "Company slug is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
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
      const response = await authService.login(formData);
      login(response);
      selectTenant(response.tenant);

      navigate("/app");
    } catch (error) {
      setServerError(error.response?.data?.message || error.message || "Unable to log in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-12">

        {/* Logo */}
        <Link
          to="/"
          className="mb-8 flex items-center justify-center gap-2"
        >
          <div className="rounded-xl bg-blue-600 p-3 text-white">
            <Store size={25} />
          </div>

          <span className="text-2xl font-bold text-gray-900">
            RetailFlow <span className="text-blue-600">POS</span>
          </span>
        </Link>

        {/* Login card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">

          <div className="mb-7 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <LogIn size={23} />
            </div>

            <h1 className="text-2xl font-bold text-gray-900">
              Welcome Back
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Log in to manage your retail business.
            </p>
          </div>

          {serverError && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-red-100 bg-red-50 p-3 text-sm text-red-600"
            >
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <Input
              label="Company Slug"
              placeholder="e.g. my-retail-store"
              value={formData.tenantSlug}
              onChange={(value) => handleChange("tenantSlug", value)}
              error={errors.tenantSlug}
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

            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  Password
                </span>

                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-blue-600 hover:text-blue-700"
                >
                  Forgot Password?
                </Link>
              </div>

              <Input
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(value) => handleChange("password", value)}
                error={errors.password}
                required
              />
            </div>

            <Button
              type="submit"
              fullWidth
              loading={loading}
              icon={<ArrowRight size={18} />}
            >
              Login to Dashboard
            </Button>

          </form>

          <div className="mt-7 border-t border-gray-100 pt-6 text-center">
            <p className="text-sm text-gray-500">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-blue-600 hover:text-blue-700"
              >
                Create Account
              </Link>
            </p>
          </div>

        </div>

        <p className="mt-7 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} RetailFlow POS
        </p>

      </div>
    </div>
  );
}

export default LoginPage;
