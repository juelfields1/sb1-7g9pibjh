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

export default function PrivacyPage() {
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
            <h1 className="text-3xl md:text-4xl font-serif mb-4">Privacy Policy</h1>
            <p className="text-sm text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            
            <div className="space-y-8 text-gray-300">
              <div>
                <p className="text-sm leading-relaxed mb-6">
                  At Exotic Creations, we are committed to protecting your privacy and ensuring the security of your personal data. 
                  This Privacy Policy explains how we collect, use, process, and protect your information in compliance with the 
                  General Data Protection Regulation (GDPR) and other applicable privacy laws.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">1. Information We Collect</h2>
                <p className="text-sm leading-relaxed mb-3">
                  We collect and process the following categories of personal data:
                </p>
                <div className="ml-4 space-y-3">
                  <div>
                    <h3 className="font-medium text-base mb-2">Personal Information:</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                      <li>Full name and contact details (email address, phone number)</li>
                      <li>Business information (company name, position, business size)</li>
                      <li>Service preferences and requirements</li>
                      <li>Communication history and feedback</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-medium text-base mb-2">Technical Information:</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                      <li>IP address, browser type and version</li>
                      <li>Device information and operating system</li>
                      <li>Website usage data and analytics</li>
                      <li>Cookies and similar tracking technologies</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-medium text-base mb-2">Marketing Information:</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                      <li>Marketing preferences and consent records</li>
                      <li>Email engagement metrics</li>
                      <li>Lead source and referral information</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">2. How We Use Your Information</h2>
                <p className="text-sm leading-relaxed mb-3">
                  We process your personal data for the following purposes:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2 text-sm ml-4">
                  <li><strong>Service Delivery:</strong> To provide our AI automation services and respond to your inquiries</li>
                  <li><strong>Communication:</strong> To contact you about our services, demos, and support</li>
                  <li><strong>Personalization:</strong> To customize your experience and provide relevant recommendations</li>
                  <li><strong>Analytics:</strong> To analyze website performance and improve our services</li>
                  <li><strong>Marketing:</strong> To send promotional materials (with your consent)</li>
                  <li><strong>Legal Compliance:</strong> To comply with applicable laws and regulations</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">3. Legal Basis for Processing</h2>
                <p className="text-sm leading-relaxed mb-3">
                  Under GDPR, we process your personal data based on the following legal grounds:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2 text-sm ml-4">
                  <li><strong>Consent:</strong> When you voluntarily provide information through forms or agree to marketing communications</li>
                  <li><strong>Legitimate Interest:</strong> For business analytics, security, and service improvement</li>
                  <li><strong>Contract Performance:</strong> To deliver services you've requested</li>
                  <li><strong>Legal Obligation:</strong> To comply with applicable laws and regulations</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">4. Data Sharing and Disclosure</h2>
                <p className="text-sm leading-relaxed mb-3">
                  We do not sell your personal data. We may share your information with:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2 text-sm ml-4">
                  <li><strong>Service Providers:</strong> Third-party vendors who assist with website hosting, email services, and analytics (all bound by data processing agreements)</li>
                  <li><strong>Legal Authorities:</strong> When required by law, court order, or legal process</li>
                  <li><strong>Business Partners:</strong> Only with your explicit consent for joint marketing or service delivery</li>
                  <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets (with appropriate safeguards)</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">5. Data Retention</h2>
                <p className="text-sm leading-relaxed">
                  We retain your personal data only as long as necessary for the purposes outlined in this policy:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm ml-4">
                  <li><strong>Contact Information:</strong> Up to 7 years for business communications</li>
                  <li><strong>Marketing Data:</strong> Until you withdraw consent or 3 years of inactivity</li>
                  <li><strong>Technical Data:</strong> Up to 26 months for analytics purposes</li>
                  <li><strong>Legal Records:</strong> As required by applicable laws</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">6. Your Rights Under GDPR</h2>
                <p className="text-sm leading-relaxed mb-3">
                  You have the following rights regarding your personal data:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2 text-sm ml-4">
                  <li><strong>Right of Access:</strong> Request copies of your personal data</li>
                  <li><strong>Right to Rectification:</strong> Correct inaccurate or incomplete data</li>
                  <li><strong>Right to Erasure:</strong> Request deletion of your data ("right to be forgotten")</li>
                  <li><strong>Right to Restrict Processing:</strong> Limit how we use your data</li>
                  <li><strong>Right to Data Portability:</strong> Receive your data in a structured format</li>
                  <li><strong>Right to Object:</strong> Object to processing based on legitimate interest or direct marketing</li>
                  <li><strong>Right to Withdraw Consent:</strong> Withdraw consent at any time where processing is based on consent</li>
                </ul>
                <p className="text-sm leading-relaxed mt-3">
                  To exercise these rights, please contact us at juelfields11@gmail.com. We will respond within 30 days.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">7. Data Security</h2>
                <p className="text-sm leading-relaxed">
                  We implement comprehensive technical and organizational security measures to protect your personal data:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm ml-4">
                  <li>SSL/TLS encryption for data transmission</li>
                  <li>Secure data storage with encryption at rest</li>
                  <li>Regular security assessments and penetration testing</li>
                  <li>Access controls and employee training</li>
                  <li>Regular backups and disaster recovery procedures</li>
                  <li>Compliance with industry security standards</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">8. Cookies and Tracking Technologies</h2>
                <p className="text-sm leading-relaxed mb-3">
                  We use cookies and similar technologies to enhance your experience:
                </p>
                <div className="ml-4 space-y-2">
                  <div>
                    <p className="text-sm"><strong>Essential Cookies:</strong> Necessary for website functionality</p>
                  </div>
                  <div>
                    <p className="text-sm"><strong>Analytics Cookies:</strong> To understand how you use our website (Google Analytics)</p>
                  </div>
                  <div>
                    <p className="text-sm"><strong>Marketing Cookies:</strong> To deliver relevant advertisements (with consent)</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed mt-3">
                  You can control cookies through your browser settings. However, disabling certain cookies may affect website functionality.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">9. International Data Transfers</h2>
                <p className="text-sm leading-relaxed">
                  Your data may be processed outside the European Economic Area (EEA). When this occurs, we ensure adequate protection through:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm ml-4">
                  <li>European Commission adequacy decisions</li>
                  <li>Standard Contractual Clauses (SCCs)</li>
                  <li>Binding Corporate Rules where applicable</li>
                  <li>Other appropriate safeguards recognized by GDPR</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">10. Children's Privacy</h2>
                <p className="text-sm leading-relaxed">
                  Our services are not intended for individuals under 16 years of age. We do not knowingly collect or process personal data from children under 16. If you believe we have inadvertently collected such information, please contact us immediately.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">11. Changes to This Privacy Policy</h2>
                <p className="text-sm leading-relaxed">
                  We may update this Privacy Policy periodically to reflect changes in our practices, technology, or legal requirements. We will notify you of material changes by:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm ml-4">
                  <li>Posting the updated policy on our website</li>
                  <li>Email notification for significant changes</li>
                  <li>Prominent notice on our website</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">12. Contact Information</h2>
                <p className="text-sm leading-relaxed mb-3">
                  For questions about this Privacy Policy, to exercise your rights, or to file a complaint, please contact us:
                </p>
                <div className="bg-black/30 p-4 rounded-md border border-gold/20">
                  <p className="text-sm font-medium mb-2">Data Protection Contact:</p>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li><strong>Email:</strong> juelfields11@gmail.com</li>
                    <li><strong>Phone:</strong> (773)-554-4384</li>
                    <li><strong>Address:</strong> Chicago Illinois</li>
                  </ul>
                </div>
                <p className="text-sm leading-relaxed mt-4">
                  You also have the right to lodge a complaint with your local data protection authority if you believe we have not handled your data appropriately.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">13. Consent Management</h2>
                <p className="text-sm leading-relaxed">
                  Where we process your data based on consent, you can:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm ml-4">
                  <li>Withdraw consent at any time by contacting us</li>
                  <li>Manage your communication preferences</li>
                  <li>Opt-out of marketing communications via unsubscribe links</li>
                  <li>Update your cookie preferences through browser settings</li>
                </ul>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="elegant-button">
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button asChild variant="outline" className="border-white/30 hover:border-white/50">
                <Link href="/">Return Home</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}