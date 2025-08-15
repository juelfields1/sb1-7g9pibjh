"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Cpu, Menu, X, Phone, MessageSquare, Calendar, Users, Hotel } from "lucide-react";
import { motion } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/70 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 grid grid-cols-3 items-center">
        {/* Logo - Left Side */}
        <div className="flex justify-start">
          <Link href="/">
            <motion.div 
              className="flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <Hotel className="h-7 w-7 text-gold" />
              <span className="text-xl font-serif tracking-wide text-white">Exotic Creations</span>
            </motion.div>
          </Link>
        </div>

        {/* Navigation - Center */}
        <nav className="hidden md:flex items-center justify-center gap-8">
          {links.map((link) => {
            const isActive = pathname === link.href || 
              (link.href !== "/" && pathname.startsWith(link.href));
            
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-white/90 hover:text-gold transition-colors duration-300 relative group text-sm uppercase tracking-wider ${
                  isActive ? 'font-bold text-gold' : ''
                }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-0 h-px bg-gold transition-all duration-300 ${
                  isActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            );
          })}
        </nav>

        {/* CTA Button - Right Side */}
        <div className="hidden md:flex justify-end">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              asChild
              className="elegant-button uppercase tracking-wider text-sm font-light"
            >
              <Link href="/contact">Book a Demo</Link>
            </Button>
          </motion.div>
        </div>


        {/* Mobile Menu Trigger */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild className="md:hidden justify-self-end">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full bg-black/95 backdrop-blur-lg pt-12 border-gold/10">
            <SheetTitle className="text-center text-xl font-serif">Navigation Menu</SheetTitle>
            <nav className="flex flex-col gap-6 items-center pt-8">
              {links.map((link) => {
                const isActive = pathname === link.href || 
                  (link.href !== "/" && pathname.startsWith(link.href));
                
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-xl font-medium text-white/90 hover:text-gold transition-colors uppercase tracking-wider text-sm relative group ${
                      isActive ? 'font-bold text-gold' : ''
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                    <span className={`absolute bottom-0 left-0 h-px bg-gold transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}></span>
                  </Link>
                );
              })}
              <Button
                asChild
                className="elegant-button mt-4 w-full uppercase tracking-wider text-sm font-light"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Link href="/contact">Book a Demo</Link>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  );
}