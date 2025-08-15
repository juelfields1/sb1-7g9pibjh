import Link from "next/link";
import { Hotel, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  { name: "AI Voice Caller", href: "/services#voice" },
  { name: "Customer Service Automation", href: "/services#customer-service" },
  { name: "Appointment Booking Agent", href: "/services#booking" },
];

const company = [
  { name: "About Us", href: "/about" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-black/80 border-t border-gray-900 mt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <Link href="/">
              <div className="flex items-center gap-2 mb-6">
                <Hotel className="h-5 w-5 text-gold" />
                <span className="text-lg font-serif tracking-wide text-white">Exotic Creations</span>
              </div>
            </Link>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              AI Solutions for Local Businesses Streamlining Operations & Enhancing Customer Experiences with Elegance and Efficiency
            </p>
          </div>
          
          <div>
            <h3 className="text-sm uppercase tracking-wider text-white font-medium mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link href={service.href} className="text-gray-400 hover:text-gold transition-colors duration-300 text-sm">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm uppercase tracking-wider text-white font-medium mb-6">Company</h3>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-gray-400 hover:text-gold transition-colors duration-300 text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm uppercase tracking-wider text-white font-medium mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="h-4 w-4 text-gold mr-3 mt-0.5" />
                <span className="text-gray-400 text-sm">(773)-554-4384</span>
              </li>
              <li className="flex items-start">
                <Mail className="h-4 w-4 text-gold mr-3 mt-0.5" />
                <span className="text-gray-400 text-sm">juelfields11@gmail.com</span>
              </li>
              <li className="flex items-start">
                <MapPin className="h-4 w-4 text-gold mr-3 mt-0.5" />
                <span className="text-gray-400 text-sm">Chicago Illinois</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-900 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-500 text-xs mb-4 sm:mb-0">
            © {new Date().getFullYear()} Exotic Creations. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs">
            <Link href="/privacy" className="text-gray-500 hover:text-gold transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-500 hover:text-gold transition-colors duration-300">
              Terms of Service
            </Link>
            <Link href="/data-processing-agreement" className="text-gray-500 hover:text-gold transition-colors duration-300">
              Data Processing Agreement
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}