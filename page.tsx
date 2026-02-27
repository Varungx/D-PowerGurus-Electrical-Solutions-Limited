import { ShieldCheck, Zap, Users, History, Award, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const values = [
  {
    title: "Safety First",
    description: "We never compromise on safety. Every installation follows strict local and international codes.",
    icon: ShieldCheck,
  },
  {
    title: "Reliability",
    description: "When we say we'll be there, we'll be there. We respect your time and your property.",
    icon: Zap,
  },
  {
    title: "Expertise",
    description: "Our team consists of trained professionals with years of experience in complex electrical systems.",
    icon: Award,
  },
  {
    title: "Customer Focus",
    description: "We listen to your needs and provide solutions that fit your budget and requirements.",
    icon: Users,
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-charcoal text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6">About Us</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Dedicated to powering the homes and businesses of Trinidad and Tobago with integrity and excellence.
          </p>
        </div>
      </section>

      {/* Company Profile */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-primary font-bold uppercase tracking-widest text-sm">Our Story</h2>
                <p className="text-4xl font-black text-charcoal">D’ Power Gurus Electrical Solutions Ltd</p>
                <div className="w-24 h-1.5 bg-secondary rounded-full"></div>
              </div>
              
              <div className="space-y-6 text-gray-500 leading-relaxed">
                <p>
                  Founded on the principles of technical excellence and uncompromising safety, D’ Power Gurus has grown into a leading electrical contractor in Trinidad and Tobago.
                </p>
                <p>
                  We specialize in high-quality electrical installations for both residential and commercial clients. Our team is driven by the goal of providing "contractor-grade" work—meaning every wire, every panel, and every fixture is installed to the highest professional standards.
                </p>
                <p>
                  Whether we are rewiring a family home or designing the electrical infrastructure for a new retail space, we bring the same level of focus and dedication to every project.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-3xl font-black text-primary mb-1">100%</p>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Safety Record</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-3xl font-black text-primary mb-1">Licensed</p>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">& Insured</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] bg-gray-100 rounded-3xl overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                  <Zap className="h-40 w-40" />
                </div>
                {/* Image placeholder */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent"></div>
                <div className="absolute bottom-10 left-10 right-10 text-white">
                  <p className="text-2xl font-bold mb-2">"Safety is not just a standard, it's our culture."</p>
                  <p className="text-sm opacity-80">— The Gurus Team</p>
                </div>
              </div>
              {/* Decorative circle */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary rounded-full -z-10 blur-2xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Our Values</h2>
            <p className="text-4xl font-black text-charcoal">What Drives Us</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto text-primary">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-charcoal">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-charcoal rounded-[3rem] p-12 md:p-20 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 -skew-x-12 transform origin-top"></div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                  Why Clients Trust <span className="text-primary">D’ Power Gurus</span>
                </h2>
                <div className="space-y-4">
                  {[
                    "Transparent, Upfront Pricing",
                    "Certified & Experienced Technicians",
                    "Modern Diagnostics & Tools",
                    "Compliance with Local Electrical Codes",
                    "Cleanup After Every Job",
                    "24/7 Support for Emergencies"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-white">
                      <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4">
                  <Link href="/contact" className="inline-block bg-primary text-white px-10 py-4 rounded-xl font-bold hover:bg-primary-dark transition-all">
                    Get Started With Us
                  </Link>
                </div>
              </div>
              
              <div className="hidden lg:grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 flex flex-col items-center justify-center p-8 text-center">
                    <p className="text-4xl font-black text-secondary mb-2">100%</p>
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Quality Guarantee</p>
                  </div>
                  <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 flex flex-col items-center justify-center p-8 text-center translate-x-12">
                    <p className="text-4xl font-black text-primary mb-2">24/7</p>
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Support</p>
                  </div>
                </div>
                <div className="space-y-6 pt-12">
                  <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 flex flex-col items-center justify-center p-8 text-center">
                    <p className="text-4xl font-black text-white mb-2">T&T</p>
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Wide Coverage</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
