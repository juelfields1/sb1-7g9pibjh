"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EnhancedContactForm } from "@/components/enhanced-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Send, Calendar, MessageSquare, Building, Hotel, X } from "lucide-react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useBookingAlert } from "@/hooks/use-booking-alert";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { MultiSelect } from "@/components/ui/multi-select";
import { BookingAlert } from "@/components/ui/booking-alert";

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5 }
  }
};

const serviceOptions = [
  { label: "AI Voice Caller", value: "voice" },
  { label: "Guest Service Agents", value: "customer-service" },
  { label: "Booking", value: "booking" },
  { label: "Resume AI Filter", value: "lead-gen" }
];

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  hotelName: z.string().min(2, { message: "Hotel name must be at least 2 characters." }),
  position: z.string().min(2, { message: "Position must be at least 2 characters." }),
  rooms: z.string().min(1, { message: "Please select your property size." }),
  serviceType: z.enum(["single", "multiple"], { 
    required_error: "Please select a service type." 
  }),
  service: z.string().optional(),
  multipleServices: z.array(z.string()).optional(),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
}).refine((data) => {
  if (data.serviceType === "single") {
    return !!data.service;
  } else {
    return data.multipleServices && data.multipleServices.length > 0;
  }
}, {
  message: "Please select at least one service.",
  path: ["multipleServices"],
});

export default function ContactPage() {
  const { toast } = useToast();
  const { 
    showAlert, 
    alerts, 
    dismissAlert
  } = useBookingAlert({
    defaultConfig: {
      frequency: 1,
      sound: false,
      duration: 7000,
      animation: "slide",
    },
  });
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      hotelName: "",
      position: "",
      rooms: "",
      serviceType: "single",
      service: "",
      multipleServices: [], // Initialize as empty array
      message: "",
    },
  });

  const serviceType = form.watch("serviceType");

  function onSubmit(values: z.infer<typeof formSchema>) {
    // In a real app, you would send this data to your backend
    console.log(values);

    // Show booking alert
    showAlert(`🎉 ${values.name} just scheduled a demo!`);
    
    // Show success toast
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    
    // Reset form
    form.reset();
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="pt-12 pb-10 px-4 relative">
        <div className="container mx-auto">
          <motion.div 
            className="text-center max-w-4xl mx-auto mb-12"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 neon-text">
              Get Your Custom AI Solution
            </h1>
            <p className="text-xl text-gray-300">
              See exactly how AI can solve your specific challenges in just 15 minutes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-10 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-effect p-8"
            >
              <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
              
              <EnhancedContactForm />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="glass-effect p-8 mb-8">
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <Phone className="h-5 w-5 text-neon-blue mr-4 mt-1" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-gray-400">(773)-554-4384</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Mail className="h-5 w-5 text-neon-purple mr-4 mt-1" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-gray-400">juelfields11@gmail.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-neon-blue mr-4 mt-1" />
                    <div>
                      <p className="font-medium">Office</p>
                      <p className="text-gray-400">Chicago Illinois</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="glass-effect p-8">
                <h2 className="text-2xl font-bold mb-6">Schedule a Demo</h2>
                <p className="text-gray-400 mb-6">
                  See our AI business solutions in action with a personalized demonstration for your business.
                </p>
                <div className="grid grid-cols-1 gap-4">
                  <Button asChild className="neon-button justify-start">
                    <a href="https://calendly.com/exoticdriveadvertising/hotel-demo" target="_blank" rel="noopener noreferrer">
                      <Calendar className="mr-2 h-4 w-4" /> Book a quick call
                    </a>
                  </Button>
                  
                  <Button asChild variant="outline" className="justify-start">
                    <Link href="/faq">
                      <MessageSquare className="mr-2 h-4 w-4" /> Get Answers (2 min read)
                    </Link>
                  </Button>
                  
                  <Button asChild variant="outline" className="justify-start">
                    <Link href="/about">
                      <Building className="mr-2 h-4 w-4" /> Meet Your AI Partners
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div 
          className="container mx-auto max-w-4xl glass-effect p-10 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 z-0"></div>
          <div className="relative z-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 neon-text">
              See Your Business 10x More Efficient?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Get a personalized demo showing exactly how much time and money you could save. Zero obligation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="neon-button">
                <Link href="/contact">
                  Show Me My Savings
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </section>
      
      {/* Render alerts */}
      {alerts.map((alert, index) => (
        <BookingAlert
          key={index}
          config={alert}
          onClose={() => dismissAlert(index)}
        />
      ))}
    </div>
  );
}
