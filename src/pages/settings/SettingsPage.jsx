import { useEffect, useState } from "react";
import settingsService from "../../services/settingsService";

import {
  Building2,
  Receipt,
  Bell,
  Shield,
  Save,
  Store
} from "lucide-react";

import Input from "../../components/common/Input";
import Select from "../../components/common/Select";
import Button from "../../components/common/Button";

function SettingsPage() {
  const [activeTab, setActiveTab] = useState("business");
  const [savedMessage, setSavedMessage] = useState("");

  const [business, setBusiness] = useState({
    businessName: "",
    email: "",
    phone: "",
    gstin: "",
    address: "",
    currency: "INR"
  });

  const [invoice, setInvoice] = useState({
    prefix: "INV",
    nextNumber: "1001",
    footer: "Thank you for shopping with us!",
    showGST: true
  });

  const [tax, setTax] = useState({
    taxEnabled: true,
    defaultGST: "18",
    taxType: "EXCLUSIVE"
  });

  const [notifications, setNotifications] = useState({
    lowStock: true,
    newSale: true,
    purchaseUpdates: true,
    subscriptionUpdates: true
  });

  const tabs = [
    { id: "business", label: "Business", icon: Building2 },
    { id: "invoice", label: "Invoice", icon: Receipt },
    { id: "tax", label: "Tax Settings", icon: Store },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield }
  ];

  const [passwords, setPasswords] = useState({ currentPassword: "", newPassword: "" });

  useEffect(() => {
    const merge = (setter) => (data) => setter((previous) => ({ ...previous, ...data }));
    settingsService.getBusinessSettings().then(merge(setBusiness)).catch(console.error);
    settingsService.getInvoiceSettings().then(merge(setInvoice)).catch(console.error);
    settingsService.getTaxSettings().then(merge(setTax)).catch(console.error);
    settingsService.getNotificationSettings().then(merge(setNotifications)).catch(console.error);
  }, []);

  const changePassword = async () => {
    try {
      await settingsService.changePassword(passwords);
      setPasswords({ currentPassword: "", newPassword: "" });
      alert("Password changed.");
    } catch (error) {
      alert(error.response?.data?.message || "Request failed.");
    }
  };

  const updateBusiness = (field, value) => {
    setBusiness((previous) => ({
      ...previous,
      [field]: value
    }));
  };

  const updateInvoice = (field, value) => {
    setInvoice((previous) => ({
      ...previous,
      [field]: value
    }));
  };

  const updateTax = (field, value) => {
    setTax((previous) => ({
      ...previous,
      [field]: value
    }));
  };

  const updateNotification = (field, value) => {
    setNotifications((previous) => ({
      ...previous,
      [field]: value
    }));
  };

  const handleSave = async (event) => {
    event.preventDefault();
    const save = {
      business: () => settingsService.updateBusinessSettings(business),
      invoice: () => settingsService.updateInvoiceSettings(invoice),
      tax: () => settingsService.updateTaxSettings(tax),
      notifications: () => settingsService.updateNotificationSettings(notifications)
    }[activeTab];
    if (!save) return;
    try {
      await save();
      setSavedMessage("Settings saved.");
    } catch (error) {
      setSavedMessage(error.response?.data?.message || "Unable to save settings.");
    }

    setTimeout(() => {
      setSavedMessage("");
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Configure your business and application preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Settings Navigation */}
        <div className="h-fit rounded-xl border border-gray-200 bg-white p-3">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                    activeTab === tab.id
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Icon size={19} />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          <form
            onSubmit={handleSave}
            className="rounded-xl border border-gray-200 bg-white"
          >
            {/* Business Settings */}
            {activeTab === "business" && (
              <div className="space-y-5 p-6">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Business Information
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Update your business details.
                  </p>
                </div>

                <Input
                  label="Business Name"
                  value={business.businessName}
                  onChange={(value) =>
                    updateBusiness("businessName", value)
                  }
                  required
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Input
                    label="Business Email"
                    type="email"
                    value={business.email}
                    onChange={(value) =>
                      updateBusiness("email", value)
                    }
                  />

                  <Input
                    label="Phone Number"
                    value={business.phone}
                    onChange={(value) =>
                      updateBusiness("phone", value)
                    }
                  />

                  <Input
                    label="GSTIN"
                    value={business.gstin}
                    onChange={(value) =>
                      updateBusiness("gstin", value.toUpperCase())
                    }
                    placeholder="Enter GSTIN"
                  />

                  <Select
                    label="Currency"
                    value={business.currency}
                    onChange={(value) =>
                      updateBusiness("currency", value)
                    }
                    options={[
                      { value: "INR", label: "INR - Indian Rupee" },
                      { value: "USD", label: "USD - US Dollar" }
                    ]}
                  />
                </div>

                <Input
                  label="Business Address"
                  value={business.address}
                  onChange={(value) =>
                    updateBusiness("address", value)
                  }
                />
              </div>
            )}

            {/* Invoice Settings */}
            {activeTab === "invoice" && (
              <div className="space-y-5 p-6">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Invoice Configuration
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Configure invoice numbering and appearance.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Input
                    label="Invoice Prefix"
                    value={invoice.prefix}
                    onChange={(value) =>
                      updateInvoice("prefix", value.toUpperCase())
                    }
                  />

                  <Input
                    label="Next Invoice Number (Preview)"
                    value={invoice.nextNumber}
                    onChange={(value) =>
                      updateInvoice("nextNumber", value)
                    }
                    disabled
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Invoice Footer
                  </label>

                  <textarea
                    rows={3}
                    value={invoice.footer}
                    onChange={(event) =>
                      updateInvoice("footer", event.target.value)
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <Toggle
                  label="Show GST details on invoices"
                  checked={invoice.showGST}
                  onChange={(value) =>
                    updateInvoice("showGST", value)
                  }
                />

                <p className="text-xs text-gray-500">
                  Invoice numbers must be generated atomically by the
                  backend. This screen is only a configuration preview.
                </p>
              </div>
            )}

            {/* Tax Settings */}
            {activeTab === "tax" && (
              <div className="space-y-5 p-6">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Tax Configuration
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Configure default tax preferences.
                  </p>
                </div>

                <Toggle
                  label="Enable GST calculations"
                  checked={tax.taxEnabled}
                  onChange={(value) =>
                    updateTax("taxEnabled", value)
                  }
                />

                <Select
                  label="Default GST Rate"
                  value={tax.defaultGST}
                  onChange={(value) =>
                    updateTax("defaultGST", value)
                  }
                  disabled={!tax.taxEnabled}
                  options={[
                    { value: "0", label: "0%" },
                    { value: "5", label: "5%" },
                    { value: "12", label: "12%" },
                    { value: "18", label: "18%" },
                    { value: "28", label: "28%" }
                  ]}
                />

                <Select
                  label="Product Price Tax Mode"
                  value={tax.taxType}
                  onChange={(value) =>
                    updateTax("taxType", value)
                  }
                  disabled={!tax.taxEnabled}
                  options={[
                    {
                      value: "EXCLUSIVE",
                      label: "Price excludes GST"
                    },
                    {
                      value: "INCLUSIVE",
                      label: "Price includes GST"
                    }
                  ]}
                />

                <p className="text-xs text-gray-500">
                  These are default preferences. Actual tax rates,
                  place-of-supply rules, CGST/SGST/IGST and invoice
                  calculations must be validated by the backend.
                </p>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === "notifications" && (
              <div className="space-y-5 p-6">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Notification Preferences
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Choose which business notifications you want.
                  </p>
                </div>

                <Toggle
                  label="Low stock alerts"
                  description="Get notified when products reach minimum stock."
                  checked={notifications.lowStock}
                  onChange={(value) =>
                    updateNotification("lowStock", value)
                  }
                />

                <Toggle
                  label="New sale notifications"
                  description="Receive alerts when a sale is completed."
                  checked={notifications.newSale}
                  onChange={(value) =>
                    updateNotification("newSale", value)
                  }
                />

                <Toggle
                  label="Purchase updates"
                  description="Receive notifications about purchase records."
                  checked={notifications.purchaseUpdates}
                  onChange={(value) =>
                    updateNotification("purchaseUpdates", value)
                  }
                />

                <Toggle
                  label="Subscription updates"
                  description="Receive renewal and billing reminders."
                  checked={notifications.subscriptionUpdates}
                  onChange={(value) =>
                    updateNotification("subscriptionUpdates", value)
                  }
                />
              </div>
            )}

            {/* Security Settings */}
            {activeTab === "security" && (
              <div className="space-y-5 p-6">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Security Settings
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Manage account security.
                  </p>
                </div>

                <div className="rounded-lg border border-gray-200 p-4">
                  <h3 className="font-semibold text-gray-800">
                    Password
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Change your account password.
                  </p>

                  <input
                    type="password"
                    placeholder="Current password"
                    value={passwords.currentPassword}
                    onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                    className="mt-3 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="password"
                    placeholder="New password"
                    value={passwords.newPassword}
                    onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                    className="mt-3 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                  <Button type="button" variant="outline" className="mt-4" onClick={changePassword}>
                    Change Password
                  </Button>
                </div>

                <div className="rounded-lg border border-gray-200 p-4">
                  <h3 className="font-semibold text-gray-800">
                    Active Sessions
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Session management will be available after backend
                    authentication is implemented.
                  </p>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="flex flex-col justify-between gap-3 border-t border-gray-100 p-5 sm:flex-row sm:items-center">
              <p className="text-sm text-green-600">
                {savedMessage}
              </p>

              <Button type="submit">
                <Save size={17} className="mr-2" />
                Save Settings
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function Toggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4">
      <div>
        <p className="text-sm font-medium text-gray-800">
          {label}
        </p>

        {description && (
          <p className="mt-1 text-xs text-gray-500">
            {description}
          </p>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-blue-600" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default SettingsPage;
