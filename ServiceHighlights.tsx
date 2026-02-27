import Link from "next/link";
import { Home, Building2, Zap, Lightbulb, ShieldAlert, Cpu, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Residential Services",
    icon: Home,
    description: "Complete home electrical solutions from new outlets to full rewiring and panel upgrades.",
    items: ["Lighting Installation", "Panel Upgrades", "Wiring & Rewiring"],
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Commercial Services",
    icon: Building2,
    description: "Expert electrical installations for offices, retail spaces, and commercial facilities.",
    items: ["Office Fit-outs", "Maintenance Contracts", "Commercial Lighting"],
    color: "bg-yellow-50 text-yellow-600",
  },
  {
    title: "Emergency Repairs",
    icon: ShieldAlert,
    description: "24/7 support for electrical faults, breaker issues, and power restoration.",
    items: ["Fault Finding", "Breaker Replacement", "Power Restoration"],
    color: "bg-red-50 text-red-600",
  },
];

export default function ServiceHighlights() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-primary font-bold uppercase tracking-widest text-sm">Our Expertise</h2>
          <p className="text-4xl md:text-5xl font-black text-charcoal">Comprehensive Solutions</p>
          <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full"></div>
          <p className="text-gray-500 max-w-2xl mx-auto pt-4">
            We provide specialized electrical services tailored to both residential homeowners and commercial business operators.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group p-8 rounded-2xl border border-gray-100 bg-white shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${service.color}`}>
                <service.icon className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-charcoal mb-4">{service.title}</h3>
              <p className="text-gray-500 mb-6 text-sm leading-relaxed">{service.description}</p>
              <ul className="space-y-3 mb-8">
                {service.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <Zap className="h-3 w-3 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link 
                href="/services" 
                className="inline-flex items-center font-bold text-primary group-hover:gap-2 transition-all"
              >
                Learn More
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link 
            href="/services" 
            className="inline-flex items-center gap-2 bg-charcoal text-white px-8 py-4 rounded-lg font-bold hover:bg-charcoal-light transition-all"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
