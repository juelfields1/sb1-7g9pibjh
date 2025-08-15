"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { ChevronRight, HelpCircle, ArrowRight } from "lucide-react";
import { useState } from "react";

// Animation variants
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

export default function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { name: "Technology", icon: HelpCircle, count: 3 },
    { name: "Integration", icon: HelpCircle, count: 2 },
    { name: "Security", icon: HelpCircle, count: 1 },
    { name: "Implementation", icon: HelpCircle, count: 2 },
    { name: "Performance", icon: HelpCircle, count: 2 }
  ];

  const faqs = [
    {
      question: "What makes your AI voice technology sound human-like?",
      answer: "Our AI uses advanced natural language processing and emotional intelligence to create natural, fluid conversations. Each voice can be customized to match your brand's personality and demographic preferences.",
      category: "Technology"
    },
    {
      question: "Is your AI compatible with my business's current systems?",
      answer: "Yes! Our solution seamlessly integrates with all major business management systems, scheduling platforms, and communication tools. We provide full integration support and documentation.",
      category: "Integration"
    },
    {
      question: "How does the AI handle unexpected customer situations?",
      answer: "Our AI continuously learns from interactions and can handle complex scenarios through sophisticated decision trees. When needed, it smoothly transfers to human staff while maintaining context.",
      category: "Technology"
    },
    {
      question: "What security measures protect customer information?",
      answer: "We maintain the highest security standards with end-to-end encryption, full GDPR and HIPAA compliance, regular security audits, and secure data storage.",
      category: "Security"
    },
    {
      question: "What's the implementation timeline?",
      answer: "Most businesses are fully operational within 24-48 hours, including system integration, staff training, voice customization, and initial testing.",
      category: "Implementation"
    },
    {
      question: "Can the AI speak multiple languages?",
      answer: "Yes, our AI is fluent in 20+ languages and can switch between them instantly, ensuring clear communication with all customers.",
      category: "Technology"
    },
    {
      question: "What ROI can local businesses expect?",
      answer: "Our clients typically see 40% reduction in operational costs, 30% increase in customer satisfaction, 25% boost in additional service revenue, and 60% decrease in wait times.",
      category: "Performance"
    },
    {
      question: "What ongoing support do you provide?",
      answer: "You'll receive 24/7 technical support, regular system updates, performance optimization, and a dedicated account manager.",
      category: "Implementation"
    },
    {
      question: "How can I measure AI performance?",
      answer: "Access real-time analytics showing response times, resolution rates, customer satisfaction scores, revenue generation, and peak handling periods.",
      category: "Performance"
    },
    {
      question: "How does AI complement my existing staff?",
      answer: "AI handles routine tasks (bookings, FAQs, basic requests) allowing your staff to focus on meaningful customer interactions and complex problem-solving.",
      category: "Integration"
    }
  ];

  const filteredFaqs = selectedCategory
    ? faqs.filter(faq => faq.category === selectedCategory)
    : faqs;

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
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-300">
              Everything you need to know about our Local Business AI Solutions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main FAQ Section */}
      <section className="py-10 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Categories Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="glass-effect p-6 sticky top-24">
                <h3 className="text-xl font-bold mb-4">Categories</h3>
                <ul className="space-y-2">
                  {categories.map((category, index) => (
                    <li key={index}>
                      <button 
                        onClick={() => setSelectedCategory(
                          selectedCategory === category.name ? null : category.name
                        )}
                        className={`flex items-center justify-between w-full p-3 hover:bg-white/5 rounded-md transition-colors ${
                          selectedCategory === category.name 
                            ? 'bg-white/10 border border-neon-blue/50' 
                            : ''
                        }`}
                      >
                        <div className="flex items-center">
                          <category.icon className={`h-5 w-5 ${
                            selectedCategory === category.name 
                              ? 'text-neon-blue' 
                              : 'text-gray-400'
                          } mr-3`} />
                          <span className={selectedCategory === category.name 
                            ? 'text-neon-blue' 
                            : 'text-gray-300'
                          }>{category.name}</span>
                        </div>
                        <span className="text-sm text-gray-400">{category.count}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 p-4 bg-neon-blue/10 rounded-md border border-neon-blue/20">
                  <h4 className="font-medium mb-2">Can't find an answer?</h4>
                  <p className="text-sm text-gray-400 mb-4">Our team is ready to help with any questions you have.</p>
                  <Button asChild variant="outline" size="sm" className="w-full justify-center">
                    <Link href="/contact">
                      Contact Us <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* FAQ Accordion */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-3"
            >
              <div className="glass-effect p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">
                    {selectedCategory ? `${selectedCategory} FAQs` : 'All FAQs'}
                  </h2>
                  {selectedCategory && (
                    <Button 
                      variant="ghost" 
                      onClick={() => setSelectedCategory(null)}
                      className="text-sm"
                    >
                      Show All
                    </Button>
                  )}
                </div>
                
                <Accordion type="single" collapsible className="w-full">
                  {filteredFaqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-800">
                      <AccordionTrigger className="text-left py-5 text-lg hover:text-neon-blue transition-colors">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-300 pb-5">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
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
              Ready to experience our AI solution?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Book a personalized demo to see how our AI can transform your hotel operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="neon-button">
                <Link href="/contact">
                  Book a Free Demo
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">
                  Contact Us
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}