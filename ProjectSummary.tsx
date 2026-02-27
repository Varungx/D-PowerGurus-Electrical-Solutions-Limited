import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";

const projects = [
  {
    title: "Commercial Retail Fit-out",
    category: "Commercial",
    image: "/api/placeholder/600/400",
    description: "Complete electrical system design and installation for a 5,000 sq ft retail space.",
  },
  {
    title: "Residential Panel Upgrade",
    category: "Residential",
    image: "/api/placeholder/600/400",
    description: "Modernizing a 40-year-old distribution board with surge protection and smart breakers.",
  },
  {
    title: "Industrial Lighting Overhaul",
    category: "Commercial",
    image: "/api/placeholder/600/400",
    description: "Energy-efficient LED conversion for a manufacturing warehouse facility.",
  },
];

export default function ProjectSummary() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-4">
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm">Our Portfolio</h2>
            <p className="text-4xl md:text-5xl font-black text-charcoal">Recent Projects</p>
            <div className="w-24 h-1.5 bg-secondary rounded-full"></div>
          </div>
          <Link 
            href="/projects" 
            className="group flex items-center gap-2 font-bold text-charcoal hover:text-primary transition-all"
          >
            View All Projects
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg bg-white">
              <div className="aspect-[4/3] bg-gray-200 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <Camera className="h-12 w-12" />
                </div>
                {/* Image would go here */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider mb-3">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-charcoal mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
