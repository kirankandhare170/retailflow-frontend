
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  CheckCircle2,
  CreditCard,
  Menu,
  Package,
  ShieldCheck,
  ShoppingCart,
  Store,
  Users,
  Zap
} from "lucide-react";

import Button from "../../components/common/Button";

const features = [
  {
    icon: ShoppingCart,
    title: "Fast POS Billing",
    description:
      "Create customer bills quickly with product search, barcode scanning and multiple payment methods."
  },
  {
    icon: Package,
    title: "Product Management",
    description:
      "Manage products, categories, prices, barcodes and GST information in one place."
  },
  {
    icon: Boxes,
    title: "Smart Inventory",
    description:
      "Monitor stock levels, track stock movements and receive low-stock alerts."
  },
  {
    icon: BarChart3,
    title: "Business Reports",
    description:
      "Understand sales performance with reports, summaries and business insights."
  },
  {
    icon: Users,
    title: "Employee Management",
    description:
      "Manage employees and assign roles with appropriate permissions."
  },
  {
    icon: ShieldCheck,
    title: "Multi-Store Management",
    description:
      "Manage multiple stores with tenant-level data isolation and store-specific access."
  }
];

const benefits = [
  "Manage multiple retail stores",
  "Track sales and inventory",
  "Generate invoices",
  "Manage employees and permissions",
  "Access business reports",
  "Use a responsive web dashboard"
];

function LandingPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          <Link to="/" className="flex items-center gap-2">
            <div className="rounded-xl bg-blue-600 p-2 text-white">
              <Store size={23} />
            </div>

            <span className="text-xl font-bold tracking-tight text-gray-900">
              RetailFlow<span className="text-blue-600"> POS</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-blue-600">
              Features
            </a>

            <Link to="/pricing" className="text-sm font-medium text-gray-600 hover:text-blue-600">
              Pricing
            </Link>

            <a href="#benefits" className="text-sm font-medium text-gray-600 hover:text-blue-600">
              Benefits
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>

            <Link to="/register">
              <Button>Get Started</Button>
            </Link>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
            aria-label="Open navigation"
            onClick={() => {
              document.getElementById("mobile-navigation")?.classList.toggle("hidden");
            }}
          >
            <Menu size={23} />
          </button>
        </div>

        {/* Mobile navigation */}
        <div id="mobile-navigation" className="hidden border-t border-gray-100 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <a href="#features" className="text-sm font-medium text-gray-700">
              Features
            </a>

            <Link to="/pricing" className="text-sm font-medium text-gray-700">
              Pricing
            </Link>

            <a href="#benefits" className="text-sm font-medium text-gray-700">
              Benefits
            </a>

            <Link to="/login" className="text-sm font-medium text-blue-600">
              Login
            </Link>

            <Link to="/register">
              <Button fullWidth>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-700">
              <Zap size={16} />
              Modern retail management software
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Run Your Retail Business
              <span className="text-blue-600"> Smarter.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
              Simplify billing, inventory, sales and employee management
              with one powerful retail POS platform.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/register">
                <Button size="lg" icon={<ArrowRight size={18} />}>
                  Start Your Business
                </Button>
              </Link>

              <Link to="/pricing">
                <Button variant="outline" size="lg">
                  View Pricing
                </Button>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-600">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-green-600" />
                Easy to use
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-green-600" />
                Multi-store support
              </span>
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="relative">
            <div className="absolute -inset-6 rounded-full bg-blue-200/30 blur-3xl" />

            <div className="relative rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-gray-100 pb-5">
                <div>
                  <p className="text-xs text-gray-400">RETAILFLOW POS</p>
                  <h3 className="mt-1 text-lg font-bold text-gray-900">
                    Business Overview
                  </h3>
                </div>

                <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                  <Store size={22} />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-blue-50 p-4">
                  <p className="text-xs text-gray-500">Today's Sales</p>
                  <p className="mt-2 text-xl font-bold text-gray-900">
                    ₹24,850
                  </p>
                  <p className="mt-1 text-xs text-green-600">
                    +12.5% this week
                  </p>
                </div>

                <div className="rounded-xl bg-purple-50 p-4">
                  <p className="text-xs text-gray-500">Total Orders</p>
                  <p className="mt-2 text-xl font-bold text-gray-900">
                    148
                  </p>
                  <p className="mt-1 text-xs text-green-600">
                    Sales activity
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-gray-100 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-semibold text-gray-800">
                    Weekly Sales
                  </p>

                  <BarChart3 size={19} className="text-blue-600" />
                </div>

                <div className="flex h-32 items-end gap-3">
                  {[42, 65, 48, 85, 60, 95, 75].map((height, index) => (
                    <div
                      key={index}
                      className="flex flex-1 flex-col items-center gap-2"
                    >
                      <div
                        className="w-full rounded-t-md bg-blue-500"
                        style={{ height: `${height}%` }}
                      />

                      <span className="text-[10px] text-gray-400">
                        {["M", "T", "W", "T", "F", "S", "S"][index]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-gray-50 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-green-100 p-2 text-green-700">
                    <CreditCard size={18} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      POS Billing
                    </p>
                    <p className="text-xs text-gray-500">
                      Ready for your next sale
                    </p>
                  </div>
                </div>

                <CheckCircle2 size={20} className="text-green-600" />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Powerful Features
          </p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            Everything Your Store Needs
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            Manage everyday retail operations from one simple platform.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-gray-100 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Icon size={25} />
                </div>

                <h3 className="text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="bg-gray-50 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Built for Retailers
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Spend Less Time Managing.
              <span className="text-blue-600"> More Time Growing.</span>
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Keep your products, customers, sales and store operations
              organized while getting a clearer view of your business.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-green-600"
                  />

                  <span className="text-sm font-medium text-gray-700">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="rounded-2xl bg-blue-600 p-8 text-white">
              <Store size={36} />

              <h3 className="mt-6 text-2xl font-bold">
                One Platform.
                <br />
                Your Entire Retail Business.
              </h3>

              <p className="mt-4 text-sm leading-7 text-blue-100">
                Bring billing, inventory and business management together.
              </p>

              <Link to="/register" className="mt-8 inline-block">
                <Button variant="secondary" icon={<ArrowRight size={17} />}>
                  Get Started
                </Button>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Call to action */}
      <section className="bg-blue-700 px-5 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">
          Ready to Simplify Your Retail Business?
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
          Explore RetailFlow POS and bring your store operations together.
        </p>

        <Link to="/register" className="mt-8 inline-block">
          <Button variant="secondary" size="lg">
            Create Your Account
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 px-5 py-10 text-gray-400">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">

          <div>
            <p className="text-lg font-bold text-white">
              RetailFlow POS
            </p>

            <p className="mt-2 text-sm">
              Retail management made simpler.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm">
            <Link to="/" className="hover:text-white">
              Home
            </Link>

            <Link to="/pricing" className="hover:text-white">
              Pricing
            </Link>

            <Link to="/login" className="hover:text-white">
              Login
            </Link>

            <Link to="/register" className="hover:text-white">
              Register
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-gray-800 pt-6 text-center text-xs">
          © {new Date().getFullYear()} RetailFlow POS. All rights reserved.
        </div>
      </footer>

    </div>
  );
}

export default LandingPage;
