import Link from "next/link";
import { Phone, MessageSquare, Calendar } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-20 bg-charcoal relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 transform origin-top"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Ready to Start Your Next <span className="text-primary">Project?</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Whether it's a small repair or a major commercial installation, our team is ready to deliver professional results with a safety-first approach.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <a 
              href="tel:8687853689" 
              className="flex flex-col items-center gap-4 bg-primary hover:bg-primary-dark text-white p-8 rounded-2xl transition-all group"
            >
              <div className="bg-white/20 p-3 rounded-full group-hover:scale-110 transition-transform">
                <Phone className="h-6 w-6" />
              </div>
              <span className="font-bold">Call Now</span>
              <span className="text-xs opacity-70">(868) 785-3689</span>
            </a>
            
            <a 
              href="https://wa.me/18687853689" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-4 bg-[#25D366] hover:bg-[#1eb956] text-white p-8 rounded-2xl transition-all group"
            >
              <div className="bg-white/20 p-3 rounded-full group-hover:scale-110 transition-transform">
                <MessageSquare className="h-6 w-6" />
              </div>
              <span className="font-bold">WhatsApp</span>
              <span className="text-xs opacity-70">Message Us Directly</span>
            </a>
            
            <Link 
              href="/contact?type=booking" 
              className="flex flex-col items-center gap-4 bg-white hover:bg-gray-100 text-charcoal p-8 rounded-2xl transition-all group"
            >
              <div className="bg-charcoal/5 p-3 rounded-full group-hover:scale-110 transition-transform">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <span className="font-bold">Book Visit</span>
              <span className="text-xs text-gray-500">Schedule Assessment</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
