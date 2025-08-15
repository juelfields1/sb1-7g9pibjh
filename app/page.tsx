"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Globe } from "@/components/ui/globe";
import { Cpu, Phone, MessageSquare, Calendar, Users, ChevronRight, ArrowRight, Star, Clock, TrendingUp, Smile, BarChart } from "lucide-react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";
import { useVapiContext } from "@/components/vapi-initializer";
import { GlowingEffect } from "@/components/ui/glowing-effect";

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  }
};

const staggerChildren = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  const { start, stop, isCallActive, isLoading } = useVapiContext();
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);

  const toggleDropdown = (index: number) => {
    // If clicking the same card that's open, close it
    // Otherwise, close any open card and open the clicked one
    setOpenDropdown(openDropdown === index ? null : index);
  };

  return (
    <>
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center py-20 px-4">
        <div className="absolute inset-0 bg-hero-pattern bg-cover bg-center opacity-70"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-background"></div>
        
        {/* Globe Background */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <Globe className="scale-[2] opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background"></div>
        </div>
        
        <div className="container mx-auto relative z-10 pt-20">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <motion.h1 
              className="text-4xl md:text-6xl font-serif mb-6 elegant-text"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              Clients First, Always
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-gray-300 mb-10 font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Empowering local businesses with sophisticated AI solutions to elevate customer experiences and streamline operations.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button asChild size="lg" className="elegant-button uppercase tracking-wide text-sm font-light">
                  <Link href="/contact">
                    Book a Demo
                  </Link>
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  onClick={isCallActive ? stop : start}
                  disabled={isLoading}
                  size="lg" 
                  variant="outline"
                  className="border-gold/40 hover:border-gold text-gold hover:bg-gold/10 uppercase tracking-wide text-sm font-light"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  {isLoading ? "Setting up your call..." : isCallActive ? "End Call" : "Try Our Agent now"}
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ duration: 3, repeat: Infinity }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5V19M12 19L5 12M12 19L19 12" />
            </svg>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-4" id="services">
        <div className="container mx-auto">
          <motion.div 
            className="text-center max-w-3xl mx-auto mb-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn}
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-6">
              Transform Your <span className="text-gradient">Business Operations</span>
            </h2>
            <p className="text-gray-400 text-lg font-light">
              Elevate customer experiences while streamlining operations with our AI-powered solutions
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerChildren}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {[
              {
                icon: Smile,
                title: "Enhance Customer Experience",
                description: "Deliver personalized AI interactions that wow every customer, from first contact to follow-up.",
                color: "text-gold",
                bgColor: "bg-gold/10",
                href: "/services#customer-service",
                dropdownContent: {
                  summary: "Smart customer support that instantly answers guest questions and handles requests through chat, phone, and email.",
                  benefits: [
                    "Guests get immediate help any time of day or night",
                    "Reduces front desk workload by handling routine inquiries",
                    "Restaurant orders and room service requests processed instantly"
                  ]
                }
              },
              {
                icon: Clock,
                title: "Optimize Efficiency",
                description: "Automate routine tasks and streamline operations, allowing your staff to focus on exceptional hospitality.",
                color: "text-gold",
                bgColor: "bg-gold/10",
                href: "/services#booking",
                dropdownContent: {
                  summary: "Automated booking system that lets customers reserve services instantly while suggesting upgrades that increase your revenue.",
                  benefits: [
                    "Customers book appointments 24/7 without staff involvement",
                    "Automatically suggests premium services during booking",
                    "Spa bookings increased by 35% with smart upselling prompts"
                  ]
                }
              },
              {
                icon: TrendingUp,
                title: "Drive Revenue Growth",
                description: "Boost sales and increase upsells with intelligent AI-driven strategies and personalized recommendations.",
                color: "text-gold",
                bgColor: "bg-gold/10",
                href: "/services#voice",
                dropdownContent: {
                  summary: "AI that makes and answers phone calls naturally, just like having a friendly team member available 24/7.",
                  benefits: [
                    "Never miss a booking call again, even at 3 AM",
                    "Handles multiple calls simultaneously during busy periods",
                    "Confirms reservations automatically, reducing no-shows by 40%"
                  ]
                }
              },
              {
                icon: BarChart,
                title: "Advanced Data Analytics",
                description: "Leverage AI to gain deep insights from your business data, identifying trends and opportunities for growth.",
                color: "text-gold",
                bgColor: "bg-gold/10",
                href: "/services#analytics",
                dropdownContent: {
                  summary: "Transform raw data into actionable insights with AI-powered analytics and reporting.",
                  benefits: [
                    "Identify key performance indicators and growth drivers",
                    "Predict future trends and customer behavior",
                    "Optimize resource allocation based on data-driven decisions"
                  ]
                }
              }
            ].map((benefit, index) => (
              <motion.div 
                key={index}
                className="relative elegant-card p-8 flex flex-col items-center text-center group subtle-shimmer"
                variants={fadeIn}
                whileHover={{ y: -10, scale: 1.01, transition: { duration: 0.5 } }}
              >
                <GlowingEffect
                  spread={30}
                  glow={true}
                  disabled={false}
                  proximity={80}
                  inactiveZone={0.3}
                  borderWidth={2}
                  variant="default"
                />
                <div className={`mb-6 ${benefit.bgColor} p-4 rounded-full`}>
                  <benefit.icon className={`h-8 w-8 ${benefit.color}`} />
                </div>
                <h3 className="text-xl font-serif mb-4">{benefit.title}</h3>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">{benefit.description}</p>
                <button 
                  onClick={() => toggleDropdown(index)}
                  className={`${benefit.color} group-hover:underline mt-auto flex items-center transition-all duration-300 text-sm cursor-pointer hover:opacity-80`}
                >
                  See how this helps {openDropdown === index ? <ChevronUp className="ml-2 h-4 w-4 transition-transform" /> : <ChevronDown className="ml-2 h-4 w-4 transition-transform" />}
                </button>
                
                {openDropdown === index && (
                  <motion.div 
                    className="mt-6 p-4 bg-black/30 rounded-lg border border-gold/20 w-full text-left overflow-hidden"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <p className="text-sm text-gray-300 mb-4">{benefit.dropdownContent.summary}</p>
                    <ul className="space-y-2">
                      {benefit.dropdownContent.benefits.map((item, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-start text-sm text-gray-400">
                          <span className="text-gold mr-2 flex-shrink-0">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Business-Specific Features */}
      <section className="py-24 px-4 bg-black/30">
        <div className="container mx-auto">
          <motion.div 
            className="text-center max-w-3xl mx-auto mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-6">
              AI Solutions <span className="text-gradient">Built for Local Businesses</span>
            </h2>
            <p className="text-gray-400 text-lg font-light">
              Purpose-built features to address the unique challenges of local business operations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16">
            {[
              {
                title: "Smart Appointment & Service Management",
                description: "Streamline customer interactions with AI-driven processes that reduce wait times and administrative work.",
                icon: Calendar,
                color: "text-gold"
              },
              {
                title: "24/7 Virtual Assistant",
                description: "Provide instant assistance to customer inquiries at any hour, in multiple languages, without adding staff.",
                icon: MessageSquare,
                color: "text-gold"
              },
              {
                title: "Intelligent Customer Services",
                description: "Enable customers to request services, schedule appointments, and provide feedback through intuitive AI interfaces.",
                icon: Cpu,
                color: "text-gold"
              },
              {
                title: "Revenue Optimization",
                description: "Intelligent sales optimization that identifies opportunities and automatically suggests relevant upsells to increase revenue.",
                icon: TrendingUp,
                benefits: [
                  "AI-powered upselling recommendations based on customer preferences",
                  "Dynamic pricing optimization and promotional targeting",
                  "Automated cross-selling during customer interactions"
                ],
                color: "text-gold"
              }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                className="flex items-start"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <div className={`p-4 rounded-full bg-black/30 backdrop-blur-md mr-5 ${feature.color}`}>
                  <feature.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-serif mb-3">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section className="py-24 px-4 bg-black/20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif mb-8">
                Measurable <span className="text-gradient">Results</span> for Your Business
              </h2>
              <p className="text-gray-400 text-lg mb-10 font-light">
                Our AI solutions deliver concrete, quantifiable improvements to your business operations and bottom line
              </p>
              
              <div className="space-y-8">
                {[
                  { metric: "40%", description: "Reduction in operational costs" },
                  { metric: "30%", description: "Increase in customer satisfaction scores" },
                  { metric: "25%", description: "Boost in additional service revenue" },
                  { metric: "60%", description: "Decrease in customer wait times" }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-xl font-serif mr-5 border border-gold/20">
                      {item.metric}
                    </div>
                    <p className="text-gray-300 text-sm">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, amount: 0.3 }}
              className="relative"
            >
              <div className="aspect-video rounded-lg overflow-hidden shadow-xl border border-gold/10 animate-glow">
                <Image 
                  src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                  alt="Business ROI Dashboard" 
                  width={600} 
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div 
                className="absolute -bottom-6 -right-6 bg-black/80 backdrop-blur rounded-lg p-5 border border-gold/20 max-w-xs"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center mb-2">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="h-3 w-3 fill-current text-gold" />
                  ))}
                </div>
                <p className="text-sm text-gray-300">
                  "We achieved full ROI within just 4 months of implementing the AI system across our properties."
                </p>
                <p className="text-xs text-gray-400 mt-2">- Owner, Multi-Location Restaurant Group</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <motion.div 
          className="container mx-auto max-w-4xl glass-effect p-12 relative overflow-hidden subtle-shimmer"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.3 }}
          whileHover={{ boxShadow: "0 20px 40px -20px rgba(0, 0, 0, 0.6)" }}
        >
          <div className="absolute inset-0 gold-gradient z-0"></div>
          <div className="relative z-10 text-center">
            <h2 className="text-3xl md:text-4xl font-serif mb-6 elegant-text">
              Ready to Save 10+ Hours Per Week?
            </h2>
            <p className="text-gray-300 text-lg mb-10 max-w-3xl mx-auto font-light">
              See exactly how our AI handles your specific business challenges in a 15-minute personalized demo.
            </p>
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button asChild size="lg" className="elegant-button uppercase tracking-wide text-sm">
                <Link href="/contact">
                  Get My Custom Demo
                </Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
    </>
  );
}