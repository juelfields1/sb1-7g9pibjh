"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function TermsPage() {
  return (
    <div className="pt-20">
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="glass-effect p-8 md:p-12"
          >
            <h1 className="text-3xl md:text-4xl font-serif mb-8">Terms of Service</h1>
            
            <div className="space-y-8 text-gray-300">
              <div>
                <h2 className="text-xl font-serif mb-4">1. Agreement to Terms</h2>
                <p className="text-sm leading-relaxed">
                  By accessing and using our services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">2. Description of Services</h2>
                <p className="text-sm leading-relaxed">
                  We provide AI-powered solutions for hotels, including but not limited to virtual concierge services, automated check-in/out processes, and guest communication systems.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">3. User Responsibilities</h2>
                <p className="text-sm leading-relaxed">
                  Users are responsible for maintaining the confidentiality of their account information and for all activities that occur under their account.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">4. Privacy Policy</h2>
                <p className="text-sm leading-relaxed">
                  Our privacy practices are governed by our Privacy Policy, which is incorporated into these Terms of Service by reference.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">5. Intellectual Property</h2>
                <p className="text-sm leading-relaxed">
                  All content, features, and functionality of our services are owned by us and are protected by international copyright, trademark, and other intellectual property laws.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">6. Limitation of Liability</h2>
                <p className="text-sm leading-relaxed">
                  We shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">7. Changes to Terms</h2>
                <p className="text-sm leading-relaxed">
                  We reserve the right to modify these terms at any time. We will notify users of any material changes via email or through our services.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">8. Contact Information</h2>
                <p className="text-sm leading-relaxed">
                  For questions about these Terms of Service, please contact us at:
                </p>
                <ul className="mt-2 space-y-1 text-sm">
                  <li>Email: juelfields11@gmail.com</li>
                  <li>Phone: (773)-554-4384</li>
                  <li>Address: Chicago Illinois</li>
                </ul>
              </div>
            </div>

            <div className="mt-12 flex justify-center">
              <Button asChild className="elegant-button">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}