"use client";

import { useState } from "react";
import { Send, CheckCircle2, Loader2, Upload } from "lucide-react";

export default function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    
    // Simple honeypot check
    const formData = new FormData(e.currentTarget);
    if (formData.get("website")) {
      setStatus("success"); // Pretend success for bots
      return;
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus("success");
  };

  if (status === "success") {
    return (
      <div className="py-12 text-center space-y-6 animate-in fade-in zoom-in duration-500">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600 mb-4">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h3 className="text-3xl font-black text-charcoal">Request Received!</h3>
        <p className="text-gray-500 max-w-md mx-auto">
          Thank you for reaching out. A specialist from D’ Power Gurus will review your request and contact you within 24 hours.
        </p>
        <button 
          onClick={() => setStatus("idle")}
          className="text-primary font-bold hover:underline"
        >
          Send another request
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Property Type *</label>
          <select 
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none bg-white"
          >
            <option value="">Select type...</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
            <option value="industrial">Industrial</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Service Required *</label>
          <select 
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none bg-white"
          >
            <option value="">Select service...</option>
            <option value="installation">New Installation</option>
            <option value="repair">Repair / Fault Finding</option>
            <option value="upgrade">Panel Upgrade</option>
            <option value="lighting">Lighting Installation</option>
            <option value="maintenance">Maintenance Contract</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Location / Address *</label>
        <input 
          required
          type="text" 
          placeholder="Port of Spain, Trinidad"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Description of Work *</label>
        <textarea 
          required
          rows={4}
          placeholder="Please describe what you need help with..."
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-none"
        ></textarea>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Upload Photos (Optional)</label>
        <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer group">
          <Upload className="h-8 w-8 text-gray-300 mx-auto mb-2 group-hover:text-primary transition-colors" />
          <p className="text-xs text-gray-400">Drag and drop images of your panel or project area</p>
          <input type="file" className="hidden" />
        </div>
      </div>

      <div className="space-y-4">
        <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Preferred Contact Method</label>
        <div className="flex flex-wrap gap-4">
          {["Call", "WhatsApp", "Email"].map((method) => (
            <label key={method} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="contact_method" value={method.toLowerCase()} className="w-4 h-4 text-primary" />
              <span className="text-sm text-gray-600">{method}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        disabled={status === "loading"}
        type="submit"
        className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-primary-dark transition-all disabled:opacity-50"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <Send className="h-5 w-5" />
            Send Quote Request
          </>
        )}
      </button>
    </form>
  );
}
