import Link from "next/link";
import { ShieldCheck, Zap, Phone, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-charcoal text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #007BFF 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full border border-primary/30 text-sm font-bold uppercase tracking-widest">
              <ShieldCheck className="h-4 w-4" />
              Contractor-Grade Excellence
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
              Powering Your <span className="text-primary">Vision</span> With Precision
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-xl leading-relaxed">
              Trinidad’s trusted experts for residential and commercial electrical installations. We deliver safety, reliability, and professional standards to every project.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/contact" 
                className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all group"
              >
                Request a Quote
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a 
                href="tel:8687853689" 
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="h-5 w-5" />
                (868) 785-3689
              </a>
            </div>
            
            <div className="flex items-center gap-8 pt-4">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-secondary">24/7</span>
                <span className="text-xs text-gray-400 uppercase tracking-wider">Emergency Support</span>
              </div>
              <div className="w-px h-10 bg-gray-700"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-secondary">100%</span>
                <span className="text-xs text-gray-400 uppercase tracking-wider">Safety Compliant</span>
              </div>
            </div>
          </div>
          
          <div className="relative hidden lg:block animate-in fade-in zoom-in duration-1000">
            <div className="relative z-10 rounded-2xl overflow-hidden border-4 border-primary shadow-2xl">
              {/* Using a placeholder for hero image */}
              <div className="bg-gray-800 aspect-square flex items-center justify-center">
                <Zap className="h-40 w-40 text-primary/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
                    <p className="text-sm font-medium text-gray-200">"Professionalism and safety are our top priorities. We don't just wire buildings; we power futures."</p>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center font-bold">DP</div>
                      <div>
                        <p className="text-xs font-bold">D’ Power Gurus Team</p>
                        <p className="text-[10px] text-primary uppercase font-bold">Senior Installation Lead</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-secondary/5 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
