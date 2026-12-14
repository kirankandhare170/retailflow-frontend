import authService from "../../services/authService";

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Store,
  ArrowLeft,
  Mail,
  CheckCircle
} from "lucide-react";

import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

function ForgotPasswordPage() {
  const [formData, setFormData] = useState({
    tenantSlug: "",
    email: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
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
      newErrors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address.";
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
      await authService.forgotPassword(formData);
      setSubmitted(true);
    } catch {
      setServerError("Unable to process your request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-12">

      <div className="mx-auto max-w-md">

        <Link
          to="/login"
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to Login
        </Link>

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Store size={28} />
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            RetailFlow POS
          </h1>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">

          {submitted ? (
            <div className="text-center">

              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-600">
                <CheckCircle size={30} />
              </div>

              <h2 className="text-xl font-bold text-gray-900">
                Request Submitted
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                If an account matches the information provided, password
                reset instructions will be sent to its registered email.
              </p>

              <Link to="/login" className="mt-7 block">
                <Button fullWidth>
                  Return to Login
                </Button>
              </Link>

            </div>
          ) : (
            <>
              <div className="mb-7 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Mail size={23} />
                </div>

                <h2 className="text-xl font-bold text-gray-900">
                  Forgot Password?
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Enter your company slug and registered email address.
                  We will help you reset your password.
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
                  placeholder="my-retail-store"
                  value={formData.tenantSlug}
                  onChange={(value) => handleChange("tenantSlug", value)}
                  error={errors.tenantSlug}
                  required
                />

                <Input
                  label="Registered Email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(value) => handleChange("email", value)}
                  error={errors.email}
                  required
                />

                <Button
                  type="submit"
                  fullWidth
                  loading={loading}
                >
                  Send Reset Instructions
                </Button>

              </form>
            </>
          )}

        </div>

        <p className="mt-7 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} RetailFlow POS
        </p>

      </div>
    </div>
  );
}

export default ForgotPasswordPage;
