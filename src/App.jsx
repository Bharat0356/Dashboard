import { useState } from "react";
import Navbar from "./components/Navbar";
import FormInput from "./components/FormInput";
import SelectInput from "./components/SelectInput";
import CouponOption from "./components/CouponOption";
import { ArrowLeft, WalletIcon, TagIcon, RefreshIcon, ChevronUp, ChevronDown } from "./components/Icons";

export default function App() {
  const [form, setForm] = useState({
    companyName: "Bharat Innovations Pvt. Ltd.",
    email: "Bharat.Innovations@tech.com",
    gst: "",
    pan: "",
    premise: "",
    street: "",
    state: "",
    city: "",
    country: "India",
    pinCode: "",
  });

  const [couponInput, setCouponInput] = useState("");
  const [selectedCoupon, setSelectedCoupon] = useState("WELCOME20");
  const [walletApplied, setWalletApplied] = useState(false);
  const [couponOpen, setCouponOpen] = useState(true);

  const set = (key) => (val) => setForm(f => ({ ...f, [key]: val }));

  const subtotal = 14999.00;
  const tax = 1079.64;
  const walletDiscount = walletApplied ? 500 : 0;
  const total = subtotal + tax - walletDiscount;

  const indianStates = ["Andhra Pradesh","Delhi","Gujarat","Haryana","Karnataka","Kerala","Maharashtra","Punjab","Rajasthan","Tamil Nadu","Telangana","Uttar Pradesh","West Bengal"];
  const cities = { Maharashtra: ["Mumbai","Pune","Nagpur"], Delhi: ["New Delhi","Dwarka","Noida"], Karnataka: ["Bengaluru","Mysuru","Hubli"] };
  const cityOptions = form.state ? (cities[form.state] || ["Other"]) : [];

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900 antialiased">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-6 md:py-8">
        <button className="flex items-center gap-1.5 bg-transparent border-none cursor-pointer text-[13px] font-medium text-gray-600 hover:text-gray-900 mb-5 transition-colors">
          <ArrowLeft />
          <span>Back to plans</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* LEFT: Form Layout Wrapper */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200/60 shadow-sm space-y-5">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Review your details</h1>
              <h2 className="text-[14px] font-semibold text-gray-700 mt-2">Billing Information</h2>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput label="Company Name" placeholder="abhigyan" value={form.companyName} onChange={set("companyName")} />
                <FormInput label="Email" placeholder="abhigyan.pandey@getreelax.com" value={form.email} onChange={set("email")} type="email" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput label="GST Number" placeholder="GST Number" value={form.gst} onChange={set("gst")} optional />
                <FormInput label="PAN Number" placeholder="PAN Number" value={form.pan} onChange={set("pan")} optional />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput label="Premise/House no." placeholder="Premise/House no." value={form.premise} onChange={set("premise")} />
                <FormInput label="Street" placeholder="Street" value={form.street} onChange={set("street")} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SelectInput label="State" placeholder="Select state" options={indianStates} value={form.state} onChange={set("state")} />
                <SelectInput label="City" placeholder="Select city" options={cityOptions} value={form.city} onChange={set("city")} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput label="Country" placeholder="India" value={form.country} onChange={set("country")} />
                <FormInput label="Pin Code" placeholder="Pincode" value={form.pinCode} onChange={set("pinCode")} />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button className="px-5 py-2 rounded-lg border border-gray-300 bg-white text-[13.5px] font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button className="px-5 py-2 rounded-lg border-none bg-blue-600 hover:bg-blue-700 text-[13.5px] font-semibold text-white shadow-sm transition-colors">
                Save Details
              </button>
            </div>
          </div>

          {/* RIGHT: Invoicing Totals Card Panel */}
          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-xl p-5 border border-gray-200/60 shadow-sm">
              <h2 className="text-base font-bold text-gray-900 mb-4">Order Summary</h2>

              <div className="border border-gray-200 rounded-xl p-4 flex justify-between items-center bg-gray-50/30 mb-3">
                <div>
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-xl font-extrabold text-gray-900">₹14,999</span>
                    <span className="text-xs text-gray-500">/month</span>
                  </div>
                  <div className="text-[11.5px] text-gray-500 mt-0.5">Includes 5,000 credits/mo.</div>
                </div>
                <div className="text-right">
                  <div className="text-[9px] font-bold text-blue-600 tracking-wider mb-0.5 uppercase">SELECTED PLAN</div>
                  <div className="text-[14px] font-bold text-gray-900">Startup</div>
                </div>
              </div>

              <button className="w-full py-2 rounded-lg border border-gray-200 hover:border-blue-400 bg-white flex items-center justify-center gap-2 text-[12.5px] font-semibold text-gray-700 transition-all mb-4">
                <RefreshIcon />
                <span>Upgrade to Growth Plan</span>
              </button>

              <div className="h-px bg-gray-100 mb-4" />

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <WalletIcon />
                  <div>
                    <div className="text-[12.5px] font-semibold text-gray-800">Wallet Balance</div>
                    <div className="text-[11px] text-gray-500">₹500.00 available</div>
                  </div>
                </div>
                <button
                  onClick={() => setWalletApplied(!walletApplied)}
                  className={`text-[12.5px] font-bold transition-colors bg-transparent border-none ${
                    walletApplied ? "text-red-600 hover:text-red-700" : "text-blue-600 hover:text-blue-700"
                  }`}
                >
                  {walletApplied ? "Remove" : "Apply"}
                </button>
              </div>

              <div className="h-px bg-gray-100 mb-4" />

              <button
                onClick={() => setCouponOpen(!couponOpen)}
                className="w-full flex items-center justify-between bg-transparent border-none px-0 mb-3 text-gray-700 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <TagIcon />
                  <span className="text-[13px] font-semibold">Apply Coupon</span>
                </div>
                <span className="text-gray-400">{couponOpen ? <ChevronUp /> : <ChevronDown />}</span>
              </button>

              {couponOpen && (
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      placeholder="Enter coupon code"
                      value={couponInput}
                      onChange={e => setCouponInput(e.target.value.toUpperCase())}
                      className="flex-1 h-8.5 rounded-lg border border-gray-300 px-2.5 text-[12.5px] text-gray-900 outline-none uppercase tracking-wider focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 placeholder-gray-400"
                    />
                    <button
                      onClick={() => couponInput && setSelectedCoupon(couponInput)}
                      className="px-3.5 h-8.5 rounded-lg border-none bg-blue-600 hover:bg-blue-700 text-[12.5px] font-bold text-white transition-colors"
                    >
                      Apply
                    </button>
                  </div>

                  <div>
                    <CouponOption
                      code="WELCOME20"
                      desc="20% off on your first month"
                      selected={selectedCoupon === "WELCOME20"}
                      onSelect={() => setSelectedCoupon("WELCOME20")}
                    />
                    <CouponOption
                      code="ANNUAL50"
                      desc="50% off on annual plans"
                      selected={selectedCoupon === "ANNUAL50"}
                      onSelect={() => setSelectedCoupon("ANNUAL50")}
                    />
                  </div>
                </div>
              )}

              <div className="h-px bg-gray-100 my-4" />

              <div className="flex flex-col gap-2.5 mb-4 text-[13px]">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold text-gray-900">₹{subtotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                </div>
                {walletApplied && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Wallet discount</span>
                    <span className="font-semibold text-green-600">-₹500.00</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax (18% GST)</span>
                  <span className="font-semibold text-gray-900">₹{tax.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-5">
                <span className="text-[14px] font-bold text-gray-900">Total due today</span>
                <span className="text-lg font-extrabold text-blue-600">
                  ₹{total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
              </div>

              <button className="w-full py-2.5 rounded-lg border-none bg-blue-600 hover:bg-blue-700 text-[13.5px] font-bold text-white shadow-md transition-all">
                Proceed to Payment
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}