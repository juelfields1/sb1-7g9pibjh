"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Cpu, Sparkles, TrendingUp, Lock } from "lucide-react";
import { motion } from "framer-motion";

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

export default function AboutPage() {
  const faqs = [
    {
      question: "How natural do your AI voice calls sound?",
      answer: "Our AI voice technology is nearly indistinguishable from human speech, incorporating natural pauses, emotional cues, and conversational flow. We use the latest advancements in neural text-to-speech to create voices that sound authentic, complete with appropriate intonation and emphasis."
    },
    {
      question: "Can your AI solutions integrate with our existing systems?",
      answer: "Yes, our AI solutions are designed with integration in mind. We offer pre-built connectors for popular CRM, scheduling, and business management systems including Salesforce, HubSpot, Zendesk, Google Workspace, and Microsoft 365. For custom systems, our API provides straightforward integration capabilities."
    },
    {
      question: "How does the AI handle complex or unexpected customer responses?",
      answer: "Our AI is built on advanced natural language understanding that can interpret complex statements, questions, and objections. When faced with an unexpected response, the AI can either use contextual understanding to formulate an appropriate reply or smoothly escalate to a human agent. The system continuously learns from interactions to improve handling of edge cases."
    },
    {
      question: "What kind of data security measures do you have in place?",
      answer: "Security is paramount in our operations. We implement end-to-end encryption for all data, maintain SOC 2 Type II compliance, and adhere to GDPR, HIPAA, and other relevant regulations depending on your industry. Our systems undergo regular penetration testing and security audits to ensure the highest protection standards."
    },
    {
      question: "How long does implementation take?",
      answer: "Typical implementation timelines range from 1-3 weeks depending on the complexity of your requirements and integrations. Our onboarding process includes system setup, configuration, testing, and training. We provide a dedicated implementation manager to ensure a smooth transition and minimal disruption to your operations."
    },
    {
      question: "Do you offer customization for industry-specific terminology?",
      answer: "Absolutely. We understand that different businesses have unique vocabularies and service requirements. We train our AI models with your specific terminology, protocols, and scripts to ensure accurate and appropriate communication. This includes service names, technical terms, industry language, and business-specific jargon."
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="pt-12 pb-20 px-4 relative">
        <div className="container mx-auto">
          <motion.div 
            className="text-center max-w-4xl mx-auto mb-16"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 neon-text">
              About Exotic Creations
            </h1>
            <p className="text-xl text-gray-300">
              Empowering local businesses to deliver exceptional customer experiences through AI-driven efficiency
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <h2 className="text-4xl md:text-5xl font-semibold mb-6">My Mission</h2>
              <p className="text-lg text-gray-300 mb-6">
                My mission is simple: to dedicate myself fully to helping local businesses thrive through custom AI automation. As a specialist in local business-focused AI solutions, I personally craft tailored AI agents designed to solve your business's specific operational challenges.
              </p>
              <p className="text-lg text-gray-300 mb-6">
                I believe every business has unique needs, and I put my passion, energy, and personal commitment into ensuring that the solutions I build enhance your team's efficiency and elevate the customer experience.
              </p>
              <p className="text-lg text-gray-300">
                My goal is to empower your business with technology that enhances rather than replaces the human touch that makes your service special. By automating routine tasks, I help free your staff to focus on creating meaningful customer connections and memorable experiences.
              </p>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="aspect-video rounded-xl overflow-hidden shadow-xl border border-neon-purple/20 animate-glow">
                <Image 
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                  alt="Modern Business Interior" 
                  width={600} 
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 relative bg-black/50">
        <div className="container mx-auto">
          <motion.div 
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose <span className="text-neon-blue">Our Solutions</span>
            </h2>
            <p className="text-xl text-gray-400">
              What makes our AI hospitality platform stand apart from competitors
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
                icon: Sparkles,
                title: "Local Business-Specific AI",
                description: "Our AI is specifically trained on local business scenarios and customer interactions, not generic corporate automation.",
                color: "text-neon-blue",
                bgColor: "bg-neon-blue/20"
              },
              {
                icon: TrendingUp,
                title: "Proven ROI",
                description: "Businesses using our platform typically see ROI within 3-6 months, with measurable improvements in efficiency and customer satisfaction.",
                color: "text-neon-purple",
                bgColor: "bg-neon-purple/20"
              },
              {
                icon: Lock,
                title: "Customer Data Security",
                description: "Enterprise-grade security with business-specific compliance measures to protect sensitive customer information.",
                color: "text-neon-blue",
                bgColor: "bg-neon-blue/20"
              },
              {
                icon: Cpu,
                title: "Business System Integration",
                description: "Seamless integration with all major business management systems and scheduling software.",
                color: "text-neon-purple",
                bgColor: "bg-neon-purple/20"
              }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                className="glass-effect p-6"
                variants={fadeIn}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
              >
                <div className={`${feature.bgColor} p-3 rounded-full inline-block mb-4`}>
                  <feature.icon className={`${feature.color} h-6 w-6`} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-black/50" id="faq">
        <div className="container mx-auto">
          <motion.div 
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Frequently Asked <span className="text-neon-blue">Questions</span>
            </h2>
            <p className="text-xl text-gray-400">
              Answers to common questions about our AI solutions
            </p>
          </motion.div>

          <motion.div 
            className="max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-lg font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-400">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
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
              Ready to Experience Our AI Solutions?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Contact us today for a personalized demo and consultation on how our technology can benefit your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="neon-button">
                <Link href="/contact">
                  Book a Demo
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