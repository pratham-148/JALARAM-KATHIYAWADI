import React, { useState } from "react";
import { X, Sparkles, Send, CheckCircle2 } from "lucide-react";
import { OUTLETS } from "../data/restaurantData";

interface PartyCateringModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessToast?: (msg: string) => void;
}

export const PartyCateringModal: React.FC<PartyCateringModalProps> = ({
  isOpen,
  onClose,
  onSuccessToast,
}) => {
  const [formData, setFormData] = useState({
    branchId: "shilp-arcade",
    eventType: "Family Get-Together / પ્રસંગ",
    guestCount: 50,
    date: new Date(Date.now() + 86400000 * 3).toISOString().split("T")[0],
    name: "",
    phone: "",
    serviceType: "live_service",
    notes: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("કૃપા કરીને આપનું નામ અને ફોન નંબર દાખલ કરો.");
      return;
    }

    const branch = OUTLETS.find((o) => o.id === formData.branchId) || OUTLETS[0];
    const message = `*નમસ્તે જલારામ કાઠીયાવાડી ઢાબા - પાર્ટી / કેટરિંગ ઇન્ક્વાયરી*%0A` +
      `--------------------------------%0A` +
      `*શાખા:* ${branch.name}%0A` +
      `*ગ્રાહક નામ:* ${formData.name}%0A` +
      `*ફોન:* ${formData.phone}%0A` +
      `*તારીખ:* ${formData.date}%0A` +
      `*મહેમાનો:* ${formData.guestCount} Persons (Min 35)%0A` +
      `*પ્રસંગ:* ${formData.eventType}%0A` +
      `*સેવા પ્રકાર:* ${formData.serviceType === "live_service" ? "Live Tawa Rotla Service on Site" : "Hot Insulated Bulk Parcel"}%0A` +
      (formData.notes ? `*વિશેષ નોંધ:* ${formData.notes}%0A` : "") +
      `--------------------------------%0A` +
      `૧૦૦% શુદ્ધ સીંગતેલ અને મિનરલ વોટર ભોજન ક્વોટ મોકલો.`;

    const cleanPhone = branch.phone.replace(/[^0-9]/g, "");
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, "_blank");

    if (onSuccessToast) {
      onSuccessToast("પાર્ટી ઇન્ક્વાયરી વોટ્સએપ પર તૈયાર થઈ ગઈ છે!");
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A0608]/75 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FAF6EE] border border-[#6E171E]/30 rounded-2xl p-6 sm:p-8 shadow-2xl text-[#3D1C1A] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#5B1316] hover:text-[#4A0D10] rounded-full bg-[#F3EADA] hover:bg-[#E7D8C0] transition cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#5B1316] to-[#7A1C24] flex items-center justify-center text-[#FAF6EE] font-bold shadow-md">
            <Sparkles className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#4A0D10] font-serif">
              શુભ પ્રસંગો માટે પાર્ટી & કેટરિંગ ઓર્ડર
            </h3>
            <p className="text-xs text-[#8B232B] font-semibold">
              Authentic Saurashtra Live Catering (Minimum 35 Persons)
            </p>
          </div>
        </div>

        {/* Highlight Banner */}
        <div className="bg-[#5B1316] text-[#FAF6EE] border border-amber-400/30 rounded-xl p-4 mb-6 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <p className="font-semibold text-amber-200">
              ૧૦૦% શુદ્ધ સીંગતેલ અને મિનરલ વોટર ગેરંટી • લાઈવ ગરમાગરમ દેશી બાજરી રોટલા!
            </p>
            <p className="text-[#F5E6D3]">
              લગ્ન, સગાઈ, વાસ્તુ પૂજન, બર્થડે પાર્ટી કે કોર્પોરેટ ગેધરિંગ માટે રોયલ કાઠીયાવાડી ભોજન.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#5B1316] mb-1">
                Select Nearest Dhaba Branch (શાખા)
              </label>
              <select
                value={formData.branchId}
                onChange={(e) => setFormData({ ...formData, branchId: e.target.value })}
                className="w-full bg-white border border-[#6E171E]/25 rounded-lg px-3 py-2 text-[#3D1C1A] focus:outline-none focus:border-[#6E171E]"
              >
                {OUTLETS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5B1316] mb-1">
                Event Occasion (પ્રસંગ)
              </label>
              <select
                value={formData.eventType}
                onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                className="w-full bg-white border border-[#6E171E]/25 rounded-lg px-3 py-2 text-[#3D1C1A] focus:outline-none focus:border-[#6E171E]"
              >
                <option value="Family Get-Together / પ્રસંગ">Family Gathering / કુટુંબ પ્રસંગ</option>
                <option value="Wedding / Reception / લગ્ન">Wedding / Reception / લગ્ન</option>
                <option value="Vastu Puja / Housewarming">Vastu Puja / વાસ્તુ પૂજન</option>
                <option value="Birthday / Anniversary">Birthday / Anniversary પાર્ટી</option>
                <option value="Corporate / Group Event">Corporate / ગ્રૂપ ઈવેન્ટ</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#5B1316] mb-1">
                Guest Count (મહેમાનોની સંખ્યા - Min. 35)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="35"
                  max="1500"
                  step="5"
                  value={formData.guestCount}
                  onChange={(e) =>
                    setFormData({ ...formData, guestCount: parseInt(e.target.value) || 35 })
                  }
                  className="w-full bg-white border border-[#6E171E]/25 rounded-lg px-3 py-2 text-[#3D1C1A] focus:outline-none focus:border-[#6E171E] font-semibold"
                />
                <span className="text-[#5A3A31] text-xs shrink-0">Persons</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5B1316] mb-1">
                Event Date (તારીખ)
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full bg-white border border-[#6E171E]/25 rounded-lg px-3 py-2 text-[#3D1C1A] focus:outline-none focus:border-[#6E171E]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#5B1316] mb-1">
                Your Full Name (આપનું નામ) *
              </label>
              <input
                type="text"
                required
                placeholder="उदा. Priteshbhai Patel"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white border border-[#6E171E]/25 rounded-lg px-3 py-2 text-[#3D1C1A] focus:outline-none focus:border-[#6E171E]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5B1316] mb-1">
                WhatsApp / Phone Number *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98250 XXXXX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-white border border-[#6E171E]/25 rounded-lg px-3 py-2 text-[#3D1C1A] focus:outline-none focus:border-[#6E171E]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#5B1316] mb-1">
              Service Preference (સેવા પ્રકાર)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <label
                className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition ${
                  formData.serviceType === "live_service"
                    ? "bg-[#5B1316] border-[#5B1316] text-[#FAF6EE]"
                    : "bg-white border-[#6E171E]/25 text-[#3D1C1A]"
                }`}
              >
                <input
                  type="radio"
                  name="serviceType"
                  value="live_service"
                  checked={formData.serviceType === "live_service"}
                  onChange={() => setFormData({ ...formData, serviceType: "live_service" })}
                  className="accent-amber-500"
                />
                <span className="text-xs font-semibold">Live Desi Tawa Rotla Service</span>
              </label>

              <label
                className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition ${
                  formData.serviceType === "bulk_parcel"
                    ? "bg-[#5B1316] border-[#5B1316] text-[#FAF6EE]"
                    : "bg-white border-[#6E171E]/25 text-[#3D1C1A]"
                }`}
              >
                <input
                  type="radio"
                  name="serviceType"
                  value="bulk_parcel"
                  checked={formData.serviceType === "bulk_parcel"}
                  onChange={() => setFormData({ ...formData, serviceType: "bulk_parcel" })}
                  className="accent-amber-500"
                />
                <span className="text-xs font-semibold">Insulated Hot Bulk Delivery</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#5B1316] mb-1">
              Custom Requirements or Favorite Dishes (શાક / મિષ્ટાનની પસંદગી)
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Ringan Olo, Kaju Ganthiya, Undhiyu, Bajri Churmu Ladoo, Jain options required"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full bg-white border border-[#6E171E]/25 rounded-lg px-3 py-2 text-[#3D1C1A] focus:outline-none focus:border-[#6E171E] resize-none"
            />
          </div>

          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-[#F3EADA] hover:bg-[#E7D8C0] text-[#5B1316] text-xs font-bold transition cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 bg-gradient-to-r from-[#5B1316] to-[#7A1C24] hover:from-[#7A1C24] hover:to-[#8E222B] text-[#FAF6EE] font-bold px-6 py-2.5 rounded-xl shadow-lg transition text-xs sm:text-sm cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send WhatsApp Inquiry (ઓર્ડર ક્વોટ મેળવો)</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
