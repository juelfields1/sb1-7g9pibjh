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

export default function DataProcessingAgreementPage() {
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
            <h1 className="text-3xl md:text-4xl font-serif mb-4">Data Processing Agreement</h1>
            <p className="text-sm text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            
            <div className="space-y-8 text-gray-300">
              <div>
                <p className="text-sm leading-relaxed mb-6">
                  This Data Processing Agreement ("DPA") forms part of the service agreement between Exotic Creations ("Processor") and the Client ("Controller") for the provision of AI automation services. This DPA governs the processing of personal data in accordance with GDPR and other applicable data protection laws.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">1. Definitions</h2>
                <p className="text-sm leading-relaxed mb-3">
                  The following terms have the meanings set forth below:
                </p>
                <ul className="list-disc list-inside space-y-2 text-sm ml-4">
                  <li><strong>"Controller":</strong> The Client who determines the purposes and means of processing personal data</li>
                  <li><strong>"Processor":</strong> Exotic Creations, who processes personal data on behalf of the Controller</li>
                  <li><strong>"Personal Data":</strong> Any information relating to an identified or identifiable natural person</li>
                  <li><strong>"Processing":</strong> Any operation performed on personal data</li>
                  <li><strong>"Data Subject":</strong> The individual to whom personal data relates</li>
                  <li><strong>"GDPR":</strong> General Data Protection Regulation (EU) 2016/679</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">2. Scope and Purpose</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-base mb-2">Categories of Personal Data:</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                      <li>Customer contact information (names, email addresses, phone numbers)</li>
                      <li>Business information and preferences</li>
                      <li>Communication records and interaction history</li>
                      <li>Technical data and usage analytics</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-medium text-base mb-2">Categories of Data Subjects:</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                      <li>Business customers and clients</li>
                      <li>Prospective customers</li>
                      <li>Website visitors</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-medium text-base mb-2">Purpose of Processing:</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                      <li>Provision of AI automation services</li>
                      <li>Customer communication and support</li>
                      <li>Service optimization and analytics</li>
                      <li>Marketing and business development (with consent)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">3. Processor Obligations</h2>
                <p className="text-sm leading-relaxed mb-3">
                  Exotic Creations undertakes to:
                </p>
                <ul className="list-disc list-inside space-y-2 text-sm ml-4">
                  <li>Process personal data only on documented instructions from the Controller</li>
                  <li>Ensure that personnel processing personal data are bound by confidentiality</li>
                  <li>Implement appropriate technical and organizational measures to ensure data security</li>
                  <li>Not engage sub-processors without prior written authorization from the Controller</li>
                  <li>Assist the Controller in responding to data subject requests</li>
                  <li>Assist the Controller with data protection impact assessments when required</li>
                  <li>Delete or return personal data upon termination of services</li>
                  <li>Make available all information necessary to demonstrate compliance</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">4. Technical and Organizational Measures</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-base mb-2">Technical Measures:</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                      <li>Encryption of personal data in transit and at rest</li>
                      <li>Access controls and authentication mechanisms</li>
                      <li>Regular security monitoring and logging</li>
                      <li>Automated backup and recovery systems</li>
                      <li>Network security and firewall protection</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-medium text-base mb-2">Organizational Measures:</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                      <li>Staff training on data protection and security</li>
                      <li>Clear data handling and incident response procedures</li>
                      <li>Regular security assessments and audits</li>
                      <li>Data minimization and retention policies</li>
                      <li>Vendor management and due diligence processes</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">5. Sub-Processors</h2>
                <p className="text-sm leading-relaxed mb-3">
                  Current authorized sub-processors include:
                </p>
                <div className="bg-black/30 p-4 rounded-md border border-gold/20">
                  <ul className="space-y-2 text-sm">
                    <li><strong>Cloud Hosting Provider:</strong> AWS/Google Cloud/Azure (Data hosting and infrastructure)</li>
                    <li><strong>Email Service:</strong> [Email provider] (Communication services)</li>
                    <li><strong>Analytics Service:</strong> Google Analytics (Website analytics)</li>
                  </ul>
                </div>
                <p className="text-sm leading-relaxed mt-3">
                  Any changes to sub-processors will be communicated to the Controller with 30 days' notice.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">6. International Data Transfers</h2>
                <p className="text-sm leading-relaxed">
                  Where personal data is transferred outside the EEA, we ensure adequate protection through:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm ml-4">
                  <li>European Commission adequacy decisions</li>
                  <li>Standard Contractual Clauses (SCCs)</li>
                  <li>Other appropriate safeguards as recognized under GDPR</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">7. Data Breach Notification</h2>
                <p className="text-sm leading-relaxed">
                  In the event of a personal data breach, Exotic Creations will:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm ml-4">
                  <li>Notify the Controller without undue delay and within 72 hours where feasible</li>
                  <li>Provide all relevant information about the breach</li>
                  <li>Assist with breach notification to supervisory authorities and data subjects</li>
                  <li>Take immediate measures to address and mitigate the breach</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">8. Data Subject Rights</h2>
                <p className="text-sm leading-relaxed">
                  We will assist the Controller in fulfilling data subject requests including:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm ml-4">
                  <li>Right of access and data portability</li>
                  <li>Right to rectification and erasure</li>
                  <li>Right to restrict processing</li>
                  <li>Right to object to processing</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">9. Audits and Compliance</h2>
                <p className="text-sm leading-relaxed">
                  The Controller may conduct audits or inspections to verify compliance with this DPA. 
                  We will provide reasonable cooperation and access to relevant information, systems, and personnel.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">10. Termination</h2>
                <p className="text-sm leading-relaxed">
                  Upon termination of the service agreement, we will:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm ml-4">
                  <li>Cease processing personal data</li>
                  <li>Delete or return all personal data within 30 days</li>
                  <li>Provide certification of deletion upon request</li>
                  <li>Delete existing copies unless retention is required by law</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">11. Liability</h2>
                <p className="text-sm leading-relaxed">
                  Each party shall be liable for damages caused by processing that infringes GDPR and for which it is responsible. 
                  The parties agree to cooperate in good faith to minimize any such damages.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-serif mb-4">12. Contact Information</h2>
                <div className="bg-black/30 p-4 rounded-md border border-gold/20">
                  <p className="text-sm font-medium mb-2">Data Protection Contact:</p>
                  <ul className="space-y-1 text-sm">
                    <li><strong>Email:</strong> juelfields11@gmail.com</li>
                    <li><strong>Phone:</strong> (773)-554-4384</li>
                    <li><strong>Address:</strong> Chicago Illinois</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="elegant-button">
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button asChild variant="outline" className="border-white/30 hover:border-white/50">
                <Link href="/privacy">Privacy Policy</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}