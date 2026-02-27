import Link from "next/link";
import { Zap, Phone, Mail, MapPin, MessageSquare, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white leading-none">D’ Power Gurus</span>
                <span className="text-[10px] uppercase tracking-wider text-primary font-semibold">Electrical Solutions Ltd</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Contractor-grade electrical installation firm focused on safety, reliability, and professional excellence in Trinidad and Tobago.
            </p>
            <div className="flex gap-4">
              <a href="https://wa.me/18687853689" className="bg-gray-800 p-2 rounded-full hover:bg-primary transition-colors">
                <MessageSquare className="h-5 w-5" />
              </a>
              <a href="tel:8687853689" className="bg-gray-800 p-2 rounded-full hover:bg-primary transition-colors">
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-primary w-fit pb-1">Quick Links</h3>
            <ul className="space-y-4">
              {["Services", "Projects", "About Us", "Contact", "Industries Served"].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(" ", "-")}`} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-primary w-fit pb-1">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:8687853689" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">
                    (868) 785-3689
                  </a>
                  <span className="text-[10px] text-gray-500 uppercase">Click to Call</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span className="text-gray-400 text-sm">Trinidad and Tobago</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary shrink-0" />
                <div className="flex flex-col">
                  <span className="text-gray-400 text-sm font-medium">Mon - Sat: 8:00 AM - 5:00 PM</span>
                  <span className="text-[10px] text-gray-500">24/7 Emergency Support Available</span>
                </div>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
            <h3 className="text-lg font-bold mb-4">Need a Quote?</h3>
            <p className="text-sm text-gray-400 mb-6">Get a professional assessment for your next electrical project.</p>
            <Link 
              href="/contact" 
              className="block w-full text-center bg-secondary text-charcoal py-3 rounded-lg font-bold hover:bg-secondary-light transition-all"
            >
              Request a Free Quote
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © {currentYear} D’ Power Gurus Electrical Solutions Ltd. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
