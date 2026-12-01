import React, { useState } from "react";
import { X, Calendar, Clock, Users, Utensils, CheckCircle2, Phone } from "lucide-react";
import { OUTLETS } from "../data/restaurantData";

interface TableBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessToast?: (msg: string) => void;
  defaultBranchId?: string;
}

export const TableBookingModal: React.FC<TableBookingModalProps> = ({
  isOpen,
  onClose,
  onSuccessToast,
  defaultBranchId = "shilp-arcade",
}) => {
  const [branchId, setBranchId] = useState(defaultBranchId);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState(4);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [timeSlot, setTimeSlot] = useState("19:30 (Dinner)");
  const [seatingPreference, setSeatingPreference] = useState("ac_hall");
  const [specialRequest, setSpecialRequest] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("કૃપા કરીને આપનું નામ અને ફોન નંબર દાખલ કરો.");
      return;
    }

    const branch = OUTLETS.find((o) => o.id === branchId) || OUTLETS[0];
    const message = `*નમસ્તે જલારામ કાઠીયાવાડી ઢાબા - ટેબલ બુકિંગ વિનંતી*%0A` +
      `--------------------------------%0A` +
      `*શાખા:* ${branch.name}%0A` +
      `*ગ્રાહક નામ:* ${name}%0A` +
      `*ફોન:* ${phone}%0A` +
      `*તારીખ:* ${date}%0A` +
      `*સમય:* ${timeSlot}%0A` +
      `*મહેમાનો:* ${guests} Persons%0A` +
      `*બેઠક વ્યવસ્થા:* ${seatingPreference === "ac_hall" ? "AC Family Hall" : "Traditional Baithak"}%0A` +
      (specialRequest ? `*નોંધ:* ${specialRequest}%0A` : "") +
      `--------------------------------%0A` +
      `કૃપા કરીને મારું ટેબલ કન્ફર્મ કરશો.`;

    const cleanPhone = branch.phone.replace(/[^0-9]/g, "");
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, "_blank");

    if (onSuccessToast) {
      onSuccessToast("ટેબલ બુકિંગ વિનંતી તૈયાર થઈ ગઈ છે! શાખા મેનેજર સંપર્ક કરશે.");
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl bg-stone-900 border border-amber-500/30 rounded-2xl p-6 sm:p-7 shadow-2xl text-stone-100 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white rounded-full bg-stone-800 hover:bg-stone-700 transition"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
            <Utensils className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-amber-200">
              Book a Dining Table (ટેબલ બુકિંગ)
            </h3>
            <p className="text-xs text-stone-400">
              Reserve authentic family dining across our 3 Ahmedabad outlets.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block text-xs font-semibold text-amber-300 mb-1">
              Select Outlet (શાખા પસંદ કરો)
            </label>
            <select
              value={branchId}
              onChange={(e) => setBranchId(e.target.value)}
              className="w-full bg-stone-800 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-400 font-medium"
            >
              {OUTLETS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name} {o.isMain ? "(Flagship)" : ""}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-amber-300 mb-1">
                Reservation Date (તારીખ)
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-stone-800 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-amber-300 mb-1">
                Preferred Time Slot (સમય)
              </label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full bg-stone-800 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
              >
                <optgroup label="Lunch Hours">
                  <option value="12:00 PM (Lunch)">12:00 PM (બપોર)</option>
                  <option value="12:45 PM (Lunch)">12:45 PM (બપોર)</option>
                  <option value="01:30 PM (Lunch)">01:30 PM (બપોર)</option>
                  <option value="02:15 PM (Lunch)">02:15 PM (બપોર)</option>
                </optgroup>
                <optgroup label="Dinner Hours">
                  <option value="07:00 PM (Dinner)">07:00 PM (સાંજ)</option>
                  <option value="07:45 PM (Dinner)">07:45 PM (સાંજ)</option>
                  <option value="08:30 PM (Dinner)">08:30 PM (સાંજ)</option>
                  <option value="09:15 PM (Dinner)">09:15 PM (સાંજ)</option>
                  <option value="10:00 PM (Dinner)">10:00 PM (સાંજ)</option>
                </optgroup>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-amber-300 mb-1">
                Number of Guests (સભ્યોની સંખ્યા)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  max="40"
                  value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value) || 2)}
                  className="w-full bg-stone-800 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-400 font-semibold"
                />
                <span className="text-stone-400 text-xs shrink-0">Persons</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-amber-300 mb-1">
                Seating Atmosphere (બેઠક પસંદગી)
              </label>
              <select
                value={seatingPreference}
                onChange={(e) => setSeatingPreference(e.target.value)}
                className="w-full bg-stone-800 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
              >
                <option value="ac_hall">Air Conditioned Family Dining</option>
                <option value="traditional_baithak">Traditional Saurashtra Baithak</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-amber-300 mb-1">
                Guest Name (આપનું નામ) *
              </label>
              <input
                type="text"
                required
                placeholder="उदा. Chiragbhai Shah"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-stone-800 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-amber-300 mb-1">
                Mobile / WhatsApp Number *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98250 XXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-stone-800 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-amber-300 mb-1">
              Special Requests (વધારાની જરૂરિયાત / જૈન ભોજન)
            </label>
            <input
              type="text"
              placeholder="e.g. Jain food required, High chair for child, quiet corner table"
              value={specialRequest}
              onChange={(e) => setSpecialRequest(e.target.value)}
              className="w-full bg-stone-800 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold transition cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 font-bold px-6 py-2.5 rounded-xl shadow-lg transition text-xs sm:text-sm cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirm & WhatsApp Reservation</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
