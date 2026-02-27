"use client";

import { useState } from "react";
import { Calendar, CheckCircle2, Loader2, Clock } from "lucide-react";

export default function BookingForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    
    // Simple honeypot check
    const formData = new FormData(e.currentTarget);
    if (formData.get("website")) {
      setStatus("success");
      return;
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus("success");
  };

  if (status === "success") {
    return (
      <div className="py-12 text-center space-y-6 animate-in fade-in zoom-in duration-500">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 text-primary mb-4">
          <Calendar className="h-10 w-10" />
        </div>
        <h3 className="text-3xl font-black text-charcoal">Booking Requested!</h3>
        <p className="text-gray-500 max-w-md mx-auto">
          We've received your site visit request. Our coordinator will call you shortly to confirm the date and time.
        </p>
        <button 
          onClick={() => setStatus("idle")}
          className="text-primary font-bold hover:underline"
        >
          Schedule another visit
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Honeypot */}
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Full Name *</label>
          <input 
            required
            type="text" 
            placeholder="John Doe"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Phone Number *</label>
          <input 
            required
            type="tel" 
            placeholder="(868) 000-0000"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Property Type *</label>
        <div className="flex gap-4">
          {["Residential", "Commercial"].map((type) => (
            <label key={type} className="flex-1 flex items-center justify-center gap-2 p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
              <input type="radio" name="property_type" value={type.toLowerCase()} className="w-4 h-4 text-primary" required />
              <span className="text-sm font-bold text-charcoal">{type}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Preferred Date *</label>
          <div className="relative">
            <input 
              required
              type="date" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none bg-white"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Preferred Time *</label>
          <select 
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none bg-white"
          >
            <option value="">Select time...</option>
            <option value="morning">Morning (8AM - 12PM)</option>
            <option value="afternoon">Afternoon (12PM - 5PM)</option>
            <option value="emergency">Emergency / ASAP</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Notes / Access Instructions</label>
        <textarea 
          rows={3}
          placeholder="Gate codes, specific issues, or other details..."
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-none"
        ></textarea>
      </div>

      <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10 flex items-start gap-4">
        <Clock className="h-6 w-6 text-primary shrink-0" />
        <div>
          <p className="text-sm font-bold text-charcoal">Assessment Fee Notice</p>
          <p className="text-xs text-gray-500 mt-1">A small site visit fee may apply depending on location and complexity. This fee is fully deductible from your final project cost if you proceed with us.</p>
        </div>
      </div>

      <button
        disabled={status === "loading"}
        type="submit"
        className="w-full bg-secondary text-charcoal py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-secondary-light transition-all disabled:opacity-50"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Scheduling...
          </>
        ) : (
          <>
            <Calendar className="h-5 w-5" />
            Request Site Visit
          </>
        )}
      </button>
    </form>
  );
}
