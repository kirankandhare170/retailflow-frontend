import { useEffect, useState } from "react";
import apiClient from "../../services/apiClient";
import { paySubscription } from "../../utils/razorpay";

import {
  Check,
  Crown,
  Zap,
  Building2,
  CreditCard,
  CalendarDays,
  Users,
  Store,
  Package
} from "lucide-react";

import Button from "../../components/common/Button";
import Modal from "../../components/common/Modal";

import { formatCurrency } from "../../utils/currency";

const plans = [
  {
    id: "STARTER",
    name: "Starter",
    price: 399,
    description: "For small retail shops getting started.",
    icon: Store,
    features: [
      "1 Store",
      "2 Employees",
      "500 Products",
      "Basic Sales Reports",
      "Inventory Management",
      "Email Support"
    ]
  },
  {
    id: "PROFESSIONAL",
    name: "Professional",
    price: 799,
    description: "For growing retail businesses.",
    icon: Zap,
    popular: true,
    features: [
      "3 Stores",
      "10 Employees",
      "5,000 Products",
      "Advanced Reports",
      "Purchase Management",
      "Customer Management",
      "Priority Support"
    ]
  },
  {
    id: "ENTERPRISE",
    name: "Enterprise",
    price: 1499,
    description: "For larger retail operations.",
    icon: Building2,
    features: [
      "Unlimited Stores",
      "Unlimited Employees",
      "Unlimited Products",
      "Advanced Analytics",
      "Multi-Store Management",
      "Priority Support",
      "Dedicated Assistance"
    ]
  }
];

function SubscriptionPage() {
  const [subscription, setSubscription] = useState({
    plan: "NONE", status: "INACTIVE", billingCycle: "MONTHLY",
    startDate: "-", renewalDate: "-", paymentMethod: "-", amount: 0,
    usage: { stores: 0, employees: 0, products: 0 }
  });
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [billingCycle, setBillingCycle] = useState("MONTHLY");
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const currentPlan =
    plans.find((plan) => plan.id === subscription.plan) ||
    { ...plans[0], id: "NONE", name: "No plan" };

  useEffect(() => {
    apiClient
      .get("/subscriptions/current")
      .then(({ data }) => setSubscription(data))
      .catch(() => alert("Unable to load the subscription."));
  }, []);

  const selectedPlanDetails = plans.find(
    (plan) => plan.id === selectedPlan
  );

  const getPrice = (plan) => {
    if (billingCycle === "YEARLY") {
      return plan.price * 10;
    }

    return plan.price;
  };

  const requestPlanChange = (planId) => {
    setSelectedPlan(planId);
    setShowUpgradeModal(true);
  };

  const confirmPlanChange = async () => {
    if (!selectedPlanDetails) return;
    setShowUpgradeModal(false);
    try {
      const { data } = await paySubscription(selectedPlanDetails.id, billingCycle);
      setSubscription(data);
    } catch (error) {
      alert(error.response?.data?.message || error.message || "Request failed.");
    }
    setSelectedPlan(null);
  };

  const handleCancelSubscription = async () => {
    try {
      const { data } = await apiClient.post("/subscriptions/cancel");
      setSubscription(data);
    } catch (error) {
      alert(error.response?.data?.message || error.message || "Request failed.");
    }
    setShowCancelModal(false);
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Subscription & Billing
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your RetailFlow POS subscription.
        </p>
      </div>

      {/* Current Subscription */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-blue-100">
                Current Subscription
              </p>

              <h2 className="mt-2 text-3xl font-bold">
                {currentPlan?.name || "Unknown Plan"}
              </h2>

              <p className="mt-2 text-sm text-blue-100">
                {formatCurrency(subscription.amount)} /{" "}
                {subscription.billingCycle.toLowerCase()}
              </p>
            </div>

            <div>
              <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
                {subscription.status}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-3">
          <InfoItem
            icon={<CalendarDays size={19} />}
            label="Start Date"
            value={subscription.startDate}
          />

          <InfoItem
            icon={<CalendarDays size={19} />}
            label="Renewal Date"
            value={subscription.renewalDate}
          />

          <InfoItem
            icon={<CreditCard size={19} />}
            label="Payment Method"
            value={subscription.paymentMethod}
          />
        </div>

        {subscription.status === "ACTIVE" && (
          <div className="flex justify-end border-t border-gray-100 p-5">
            <Button
              variant="outline"
              color="danger"
              onClick={() => setShowCancelModal(true)}
            >
              Cancel Subscription
            </Button>
          </div>
        )}
      </div>

      {/* Usage */}
      <div>
        <h2 className="mb-4 text-lg font-bold text-gray-900">
          Current Plan Usage
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <UsageCard
            icon={<Store size={20} />}
            label="Stores"
            used={2}
            limit={3}
          />

          <UsageCard
            icon={<Users size={20} />}
            label="Employees"
            used={6}
            limit={10}
          />

          <UsageCard
            icon={<Package size={20} />}
            label="Products"
            used={1250}
            limit={5000}
          />
        </div>
      </div>

      {/* Plan Comparison */}
      <div>
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Available Plans
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Choose the plan that suits your business.
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setBillingCycle("MONTHLY")}
              className={`rounded-md px-4 py-2 text-sm font-medium ${
                billingCycle === "MONTHLY"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600"
              }`}
            >
              Monthly
            </button>

            <button
              type="button"
              onClick={() => setBillingCycle("YEARLY")}
              className={`rounded-md px-4 py-2 text-sm font-medium ${
                billingCycle === "YEARLY"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600"
              }`}
            >
              Yearly
              <span className="ml-1 text-xs">Save 2 months</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const isCurrent = subscription.plan === plan.id;

            return (
              <div
                key={plan.id}
                className={`relative rounded-xl border bg-white p-6 ${
                  plan.popular
                    ? "border-blue-500 shadow-md"
                    : "border-gray-200"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-5 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                )}

                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {plan.description}
                    </p>
                  </div>
                </div>

                <div className="my-6">
                  <span className="text-3xl font-bold text-gray-900">
                    {formatCurrency(getPrice(plan))}
                  </span>

                  <span className="text-sm text-gray-500">
                    / {billingCycle === "YEARLY" ? "year" : "month"}
                  </span>
                </div>

                <div className="space-y-3">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-2 text-sm text-gray-600"
                    >
                      <Check
                        size={17}
                        className="mt-0.5 shrink-0 text-green-600"
                      />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="mt-7">
                  {isCurrent ? (
                    <Button fullWidth variant="outline" disabled>
                      Current Plan
                    </Button>
                  ) : (
                    <Button
                      fullWidth
                      variant={plan.popular ? "primary" : "outline"}
                      onClick={() => requestPlanChange(plan.id)}
                    >
                      {plans.findIndex((item) => item.id === plan.id) >
                      plans.findIndex((item) => item.id === subscription.plan)
                        ? "Upgrade Plan"
                        : "Change Plan"}
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Change Plan Confirmation */}
      <Modal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        title="Confirm Plan Change"
        size="sm"
      >
        {selectedPlanDetails && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              You selected the {selectedPlanDetails.name} plan.
            </p>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Selected price</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {formatCurrency(getPrice(selectedPlanDetails))}
              </p>
              <p className="text-xs text-gray-500">
                {billingCycle === "YEARLY" ? "Per year" : "Per month"}
              </p>
            </div>

            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setShowUpgradeModal(false)}
              >
                Cancel
              </Button>

              <Button onClick={confirmPlanChange}>
                Confirm Change
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Cancel Subscription Confirmation */}
      <Modal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        title="Cancel Subscription"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Are you sure you want to cancel your subscription? Your
            subscription access may change according to the cancellation
            policy.
          </p>

          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setShowCancelModal(false)}
            >
              Keep Subscription
            </Button>

            <Button
              variant="danger"
              onClick={handleCancelSubscription}
            >
              Confirm Cancellation
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
        {icon}
      </div>

      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="mt-1 text-sm font-semibold text-gray-900">
          {value}
        </p>
      </div>
    </div>
  );
}

function UsageCard({ icon, label, used, limit }) {
  const percentage = Math.min((used / limit) * 100, 100);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
          {icon}
        </div>

        <p className="font-medium text-gray-700">{label}</p>
      </div>

      <p className="mt-4 text-xl font-bold text-gray-900">
        {used.toLocaleString("en-IN")}
        <span className="text-sm font-normal text-gray-500">
          {" "}/ {limit.toLocaleString("en-IN")}
        </span>
      </p>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">
        <div
          className="h-full rounded-full bg-blue-600"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="mt-2 text-xs text-gray-500">
        {Math.round(percentage)}% used
      </p>
    </div>
  );
}

export default SubscriptionPage;
