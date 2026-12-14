
import { Link } from "react-router-dom";
import {
  Check,
  Store,
  Zap,
  Building2,
  ArrowLeft
} from "lucide-react";

import Button from "../../components/common/Button";

const plans = [
  {
    name: "Starter",
    description: "For small retail shops getting started.",
    price: 399,
    period: "month",
    icon: Store,
    popular: false,
    features: [
      "1 Store",
      "2 Employee Accounts",
      "Product Management",
      "POS Billing",
      "Basic Inventory",
      "Basic Sales Reports",
      "Email Support"
    ]
  },
  {
    name: "Professional",
    description: "For growing retail businesses.",
    price: 799,
    period: "month",
    icon: Zap,
    popular: true,
    features: [
      "3 Stores",
      "10 Employee Accounts",
      "Everything in Starter",
      "Advanced Inventory",
      "Customer Management",
      "Purchase Management",
      "Advanced Reports",
      "Priority Support"
    ]
  },
  {
    name: "Enterprise",
    description: "For larger businesses with multiple stores.",
    price: 1499,
    period: "month",
    icon: Building2,
    popular: false,
    features: [
      "Unlimited Stores",
      "Unlimited Employee Accounts",
      "Everything in Professional",
      "Advanced Role Permissions",
      "Multi-Store Reports",
      "Business Analytics",
      "Dedicated Support",
      "Custom Integrations"
    ]
  }
];

function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navigation */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-gray-900"
          >
            <Store size={23} className="text-blue-600" />
            <span>
              RetailFlow <span className="text-blue-600">POS</span>
            </span>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </header>

      {/* Heading */}
      <section className="px-5 pb-12 pt-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Simple Pricing
        </p>

        <h1 className="mt-3 text-3xl font-bold text-gray-900 sm:text-5xl">
          Choose the Right Plan
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600">
          Flexible subscription options for small shops,
          growing retailers and multi-store businesses.
        </p>

        <p className="mt-3 text-sm text-gray-500">
          Prices are illustrative and subject to final launch terms and applicable taxes.
        </p>
      </section>

      {/* Pricing cards */}
      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-20 md:grid-cols-2 xl:grid-cols-3 lg:px-8">

        {plans.map((plan) => {
          const Icon = plan.icon;

          return (
            <div
              key={plan.name}
              className={`
                relative flex flex-col rounded-2xl border bg-white p-7
                ${
                  plan.popular
                    ? "border-blue-500 shadow-xl"
                    : "border-gray-200 shadow-sm"
                }
              `}
            >

              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-xs font-semibold text-white">
                  Most Popular
                </span>
              )}

              {/* Plan heading */}
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Icon size={24} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {plan.name}
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    {plan.description}
                  </p>
                </div>
              </div>

              {/* Price */}
              <div className="mt-8">
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-bold text-gray-900">
                    ₹{plan.price}
                  </span>

                  <span className="mb-1 text-sm text-gray-500">
                    / {plan.period}
                  </span>
                </div>

                <p className="mt-2 text-xs text-gray-500">
                  Billed monthly
                </p>
              </div>

              {/* CTA */}
              <Link to="/register" className="mt-7 block">
                <Button
                  fullWidth
                  variant={plan.popular ? "primary" : "outline"}
                >
                  Choose {plan.name}
                </Button>
              </Link>

              {/* Features */}
              <div className="mt-8 border-t border-gray-100 pt-6">
                <h3 className="mb-5 text-sm font-semibold text-gray-800">
                  What's included
                </h3>

                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-gray-600"
                    >
                      <Check
                        size={17}
                        className="mt-0.5 shrink-0 text-green-600"
                      />

                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          );
        })}

      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white px-5 py-8 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} RetailFlow POS. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default PricingPage;
