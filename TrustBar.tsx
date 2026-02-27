import { Shield, Zap, Tool, Award } from "lucide-react";

const trustItems = [
  { icon: Shield, text: "Licensed & Fully Insured" },
  { icon: Award, text: "Certified Professionals" },
  { icon: Zap, text: "Safety Standards Compliant" },
  { icon: Tool, text: "Modern Equipment & Tools" },
];

export default function TrustBar() {
  return (
    <div className="bg-primary py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {trustItems.map((item, index) => (
            <div key={index} className="flex items-center justify-center gap-3 text-white">
              <item.icon className="h-5 w-5 md:h-6 md:w-6 shrink-0 opacity-90" />
              <span className="text-xs md:text-sm font-bold uppercase tracking-wide">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
