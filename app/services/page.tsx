"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollableTabs, TabsContent } from "@/components/ui/scrollable-tabs";
import { Phone, MessageSquare, Calendar, Users, Check, ChevronRight, Eye } from "lucide-react";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5 }
  }
};

const staggerChildren = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function ServicesPage() {
  const services = [
    {
      id: "voice",
      title: "AI Voice Caller",
      mobileTitle: "Call",
      subtitle: "Effortless Customer Engagement with AI Voice Caller",
      description: "Customers expect quick, friendly interactions—no matter the time of day. But manual calling slows down service and misses opportunities to impress.",
      problem: "Customers expect quick, friendly interactions—no matter the time of day. But manual calling slows down service and misses opportunities to impress.",
      solution: "Our AI Voice Caller delivers smooth, human-like conversations that feel natural and emotionally intelligent—24/7. Whether it's outbound calls for appointments or inbound customer requests, your brand voice remains consistent and welcoming.",
      icon: Phone,
      color: "text-neon-blue",
      bgColor: "bg-neon-blue/20",
      // Using a special property to indicate this is a video instead of an image
      isVideo: true,
      image: "https://vimeo.com/1068613946?share=copy#t=0",
      dropdownDescription: {
        summary: "AI that makes and answers phone calls naturally, just like having a friendly team member available 24/7.",
        benefits: [
          "Never miss a booking call again, even at 3 AM",
          "Handles multiple calls simultaneously during busy periods",
          "Confirms reservations automatically, reducing no-shows by 40%"
        ]
      },
      features: [
        "Natural-sounding voice with emotional intelligence",
        "Customizable accents and voice personalities",
        "Real-time adaptation to customer responses",
        "Seamless escalation to human agents when needed",
        "Multilingual capabilities supporting 30+ languages",
        "Complete call transcription and analytics"
      ],
      useCase: "A restaurant group reduced missed reservations by 42% by implementing our AI Voice Caller for confirming bookings and communicating with customers."
    },
    {
      id: "customer-service",
      title: "Customer service agents",
      mobileTitle: "Service",
      subtitle: "24/7 AI-powered assistant via chat and phone",
      description: "Provide instant, accurate responses to customer inquiries around the clock. Our AI assistant solution can handle complex questions, process requests, and maintain a consistent service standard.",
      problem: "Limited staff availability creates delays in customer service, especially during peak times or after hours.",
      solution: "Our AI assistant provides immediate responses to customer questions and requests through multiple channels, ensuring consistent service quality at all hours.",
      icon: MessageSquare,
      color: "text-neon-purple",
      bgColor: "bg-neon-purple/20",
      image: "https://images.unsplash.com/photo-1523908511403-7fc7b25592f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      dropdownDescription: {
        summary: "Smart customer support that instantly answers guest questions and handles requests through chat, phone, and email.",
        benefits: [
          "Guests get immediate help any time of day or night",
          "Reduces front desk workload by handling routine inquiries",
          "Restaurant orders and room service requests processed instantly"
        ]
      },
      features: [
        "Omnichannel support across voice, chat, SMS, and email",
        "Self-learning system that improves over time",
        "Integration with CRM and service management systems",
        "Sentiment analysis to gauge customer satisfaction",
        "Automatic service ticket creation and routing",
        "Comprehensive reporting and insights"
      ],
      useCase: "A salon chain implemented our customer service automation and saw a 38% reduction in support costs while improving customer satisfaction scores by 27%."
    },
    {
      id: "booking",
      title: "Appointment Booking",
      mobileTitle: "Booking",
      subtitle: "Streamlined appointment and service scheduling",
      description: "Our AI booking system intelligently manages customer scheduling, handles service confirmations, personalizes communications, and reduces wait times for a seamless experience.",
      problem: "Traditional booking processes create bottlenecks, especially during peak times, leading to customer frustration and staff stress.",
      solution: "Automate the entire process while maintaining a personalized experience, allowing customers to book and manage appointments at their convenience via their mobile device.",
      icon: Calendar,
      color: "text-neon-blue",
      bgColor: "bg-neon-blue/20",
      image: "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      dropdownDescription: {
        summary: "Automated booking system that lets customers reserve services instantly while suggesting upgrades that increase your revenue.",
        benefits: [
          "Customers book appointments 24/7 without staff involvement",
          "Automatically suggests premium services during booking",
          "Spa bookings increased by 35% with smart upselling prompts"
        ]
      },
      features: [
        "Mobile and online booking options",
        "Secure payment processing and confirmations",
        "Pre-appointment personalized communications",
        "Service selection and upgrade opportunities",
        "Automated appointment reminders",
        "Calendar integration with popular platforms"
      ],
      useCase: "A fitness center reduced booking wait times by 75% and saw a 20% increase in premium service bookings through the AI-powered system's personalized recommendations."
    },
    {
      id: "product-visualization",
      title: "Product Visualization",
      mobileTitle: "Visual",
      subtitle: "Show your product in action with automated visuals",
      description: "Show your product in action with eye-catching, automated visuals that help people understand it at a glance on social media.",
      problem: "Customers struggle to understand complex products or services without clear visual demonstrations, leading to confusion and lost sales opportunities.",
      solution: "Our Product Visualization service creates compelling, automated visual content that showcases your product's key features and benefits in an easily digestible format perfect for social media and marketing campaigns.",
      icon: Eye,
      color: "text-neon-purple",
      bgColor: "bg-neon-purple/20",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      dropdownDescription: {
        summary: "Automatically creates eye-catching videos and images that showcase your services on social media and marketing materials.",
        benefits: [
          "Save hours on content creation each week",
          "Consistent, professional visuals across all platforms",
          "Hotel room showcases generate 50% more bookings online"
        ]
      },
      features: [
        "Automated visual content generation",
        "Social media optimized formats and sizing",
        "Interactive product demonstrations",
        "Custom branding and styling options",
        "Multi-platform distribution capabilities",
        "Performance analytics and optimization"
      ],
      useCase: "A tech startup increased product understanding by 65% and social media engagement by 45% using automated product visualization videos that clearly demonstrated their software's key features."
    },
  ];

  const integrations = [
    { name: "Oracle Opera", category: "PMS" },
    { name: "Salesforce", category: "CRM" },
    { name: "HubSpot", category: "Marketing" },
    { name: "Zendesk", category: "Support" },
    { name: "Microsoft Teams", category: "Communication" },
    { name: "Slack", category: "Communication" },
    { name: "Google Workspace", category: "Productivity" },
    { name: "Zoom", category: "Meetings" },
    { name: "Shopify", category: "E-commerce" },
    { name: "Zapier", category: "Automation" },
    { name: "Cloud Elements", category: "Integration" },
    { name: "Apideck", category: "API Management" }
  ];

  const tabItems = services.map(service => ({
    id: service.id,
    label: service.title,
    mobileLabel: service.mobileTitle,
    icon: service.icon,
    iconClassName: service.color
  }));

  return (
    <div className="pt-20">
      <section className="pt-12 pb-20 px-4 relative">
        <div className="container mx-auto">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 neon-text">
              Our AI Business Solutions
            </h1>
            <p className="text-xl text-gray-300 mb-12">
              Discover our complete range of AI automation solutions designed to transform your business operations and elevate the customer experience.
            </p>
          </motion.div>

          <div className="w-full">
            <ScrollableTabs 
              defaultValue="voice"
              tabItems={tabItems}
            >
              {services.map((service) => (
                <TabsContent key={service.id} value={service.id} className="focus:outline-none">
                  <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-12"
                  >
                    <div className="order-2 lg:order-1">
                      <div className={`inline-block ${service.bgColor} rounded-full p-3 mb-6`}>
                        <service.icon className={`${service.color} h-8 w-8`} />
                      </div>
                      <h2 className="text-3xl font-bold mb-3">{service.title}</h2>
                      <p className={`text-xl ${service.color} mb-6`}>{service.subtitle}</p>
                      
                      <div className="mb-8">
                        <div className="mb-4">
                          <h3 className="text-lg font-semibold mb-2">The Challenge</h3>
                          <p className="text-gray-300">{service.problem}</p>
                        </div>
                        <div className="mb-4">
                          <h3 className="text-lg font-semibold mb-2">Our Solution</h3>
                          <p className="text-gray-300">{service.solution}</p>
                        </div>
                      </div>
                      
                      <motion.ul 
                        variants={staggerChildren} 
                        className="space-y-3 mb-8"
                      >
                        {service.features.map((feature, index) => (
                          <motion.li 
                            key={index} 
                            variants={fadeIn}
                            className="flex items-center"
                          >
                            <div className={`flex-shrink-0 ${service.color} mr-3`}>
                              <Check className="h-5 w-5" />
                            </div>
                            <span className="text-gray-300">{feature}</span>
                          </motion.li>
                        ))}
                      </motion.ul>
                      
                      <Card className="mb-8">
                        <CardContent className="p-6">
                          <h3 className="font-medium mb-2">Success Story</h3>
                          <p className="text-gray-400 text-sm">
                            {service.useCase}
                          </p>
                        </CardContent>
                      </Card>
                      
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button asChild className="neon-button">
                          <Link href="/contact">
                            Request a Demo <ChevronRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </motion.div>
                    </div>
                    
                    <div className="order-1 lg:order-2">
                      {service.isVideo ? (
                        <motion.div 
                          className="rounded-xl overflow-hidden shadow-xl border border-gray-800"
                          whileHover={{ scale: 1.03 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div style={{ padding: "56.25% 0 0 0", position: "relative" }}>
                            <iframe 
                              src="https://player.vimeo.com/video/1068613946?badge=0&autopause=0&player_id=0&app_id=58479" 
                              frameBorder="0" 
                              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media" 
                              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} 
                              title="animated-phone-call-icon-on-a-silver-cube-alpha-c-2024-02-24-02-07-59-utc"
                            >
                            </iframe>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div 
                          className="rounded-xl overflow-hidden shadow-xl border border-gray-800"
                          whileHover={{ scale: 1.03 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Image 
                            src={service.image} 
                            alt={service.title} 
                            width={600} 
                            height={400}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                </TabsContent>
              ))}
            </ScrollableTabs>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-black/50">
        <div className="container mx-auto">
          <motion.div 
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Seamless <span className="text-gradient">Integrations</span>
            </h2>
            <p className="text-xl text-gray-400">
              Our AI solutions integrate with your existing business tech stack to create a unified workflow.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {integrations.map((integration, index) => (
              <motion.div 
                key={index}
                className="glass-effect p-6 text-center card-hover-effect"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{ y: -5 }}
              >
                <p className="font-medium">{integration.name}</p>
                <p className="text-sm text-gray-400 mt-1">{integration.category}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div 
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Quick and Easy <span className="text-gradient">Implementation</span>
            </h2>
            <p className="text-xl text-gray-400">
              Our streamlined process gets your business up and running with AI in days, not months
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "1",
                title: "Discovery",
                description: "We learn about your business's specific needs, challenges, and existing systems."
              },
              {
                step: "2",
                title: "Configuration",
                description: "Our team configures the AI to match your brand voice and operational requirements."
              },
              {
                step: "3",
                title: "Integration",
                description: "We connect our solution with your existing business management systems."
              },
              {
                step: "4",
                title: "Launch",
                description: "After testing, your Voice Agent goes live."
              }
            ].map((step, index) => (
              <motion.div 
                key={index}
                className="glass-effect p-6 text-center relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center text-lg font-bold">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold mt-4 mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <motion.div 
          className="container mx-auto max-w-4xl glass-effect p-10 relative overflow-hidden shimmer"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 z-0"></div>
          <div className="relative z-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 neon-text">
              Custom Solutions for Your Business
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              We offer tailored packages based on your business size, specific needs, and goals. Contact us for a personalized quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button asChild size="lg" className="neon-button">
                  <Link href="/contact">
                    Get a Custom Quote
                  </Link>
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button asChild variant="outline" size="lg" className="border-white/30 hover:border-white/50">
                  <Link href="/contact">
                    Schedule a Call
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}