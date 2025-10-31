import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowLeft, Shield, Eye, Lock, Database, UserCheck } from 'lucide-react';

interface PrivacyPageProps {
  onNavigate: (page: string) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 to-blue-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-6"
          >
            <Button
              variant="outline"
              onClick={() => onNavigate('home')}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Button>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg text-gray-600">
              Last updated: January 13, 2025
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8 space-y-8">
              {/* Introduction */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Privacy Matters to Us</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  At STEMway, we are committed to protecting your privacy and ensuring the security of your personal 
                  information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                  when you visit our website or use our services.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  By using STEMway's services, you consent to the data practices described in this policy. If you do 
                  not agree with this policy, please do not use our services.
                </p>
              </div>

              {/* Information We Collect */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Database className="w-5 h-5 text-blue-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">1. Information We Collect</h2>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">1.1 Personal Information</h3>
                    <p className="text-gray-700 leading-relaxed mb-2">
                      We collect personal information that you voluntarily provide when you:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                      <li>Register for courses or create an account</li>
                      <li>Make a purchase or payment</li>
                      <li>Subscribe to our newsletter</li>
                      <li>Contact us for support or inquiries</li>
                      <li>Fill out forms on our website</li>
                    </ul>
                    <p className="text-gray-700 leading-relaxed mt-3">
                      This may include: name, email address, phone number, postal address, date of birth, grade/class, 
                      parent/guardian information, and payment details.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">1.2 Automatically Collected Information</h3>
                    <p className="text-gray-700 leading-relaxed mb-2">
                      When you visit our website, we automatically collect certain information about your device, including:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                      <li>IP address and browser type</li>
                      <li>Operating system and device information</li>
                      <li>Pages visited and time spent on pages</li>
                      <li>Referring website addresses</li>
                      <li>Cookies and similar tracking technologies</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">1.3 Student Information</h3>
                    <p className="text-gray-700 leading-relaxed">
                      For enrolled students, we may collect academic progress, attendance records, project submissions, 
                      and performance data to provide personalized learning experiences and track educational outcomes.
                    </p>
                  </div>
                </div>
              </div>

              {/* How We Use Your Information */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <UserCheck className="w-5 h-5 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">2. How We Use Your Information</h2>
                </div>
                
                <p className="text-gray-700 leading-relaxed mb-3">
                  We use the collected information for the following purposes:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li><strong>Course Delivery:</strong> To provide, operate, and deliver our educational courses and services</li>
                  <li><strong>Communication:</strong> To send course updates, schedules, important announcements, and respond to inquiries</li>
                  <li><strong>Payment Processing:</strong> To process transactions and send billing information</li>
                  <li><strong>Personalization:</strong> To customize your learning experience and recommend suitable courses</li>
                  <li><strong>Improvement:</strong> To analyze usage patterns and improve our website and services</li>
                  <li><strong>Marketing:</strong> To send newsletters, promotional materials, and updates about new courses (with consent)</li>
                  <li><strong>Safety & Security:</strong> To protect against fraud, unauthorized access, and ensure platform security</li>
                  <li><strong>Legal Compliance:</strong> To comply with applicable laws and regulations</li>
                </ul>
              </div>

              {/* Information Sharing */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <Eye className="w-5 h-5 text-purple-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">3. How We Share Your Information</h2>
                </div>
                
                <p className="text-gray-700 leading-relaxed mb-3">
                  STEMway does not sell or rent your personal information to third parties. We may share your information in the following circumstances:
                </p>
                
                <div className="space-y-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">3.1 Service Providers</h3>
                    <p className="text-gray-700 leading-relaxed">
                      We may share information with trusted third-party service providers who assist us in operating our 
                      website, conducting business, or servicing you (e.g., payment processors, email services, analytics 
                      providers). These parties are contractually obligated to keep your information confidential.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">3.2 Legal Requirements</h3>
                    <p className="text-gray-700 leading-relaxed">
                      We may disclose your information if required by law, court order, or government regulation, or if 
                      we believe such action is necessary to comply with legal processes or protect our rights.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">3.3 Business Transfers</h3>
                    <p className="text-gray-700 leading-relaxed">
                      In the event of a merger, acquisition, or sale of assets, your information may be transferred to 
                      the acquiring entity, subject to the same privacy protections.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">3.4 With Your Consent</h3>
                    <p className="text-gray-700 leading-relaxed">
                      We may share your information with other parties when you give us explicit consent to do so.
                    </p>
                  </div>
                </div>
              </div>

              {/* Data Security */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                    <Lock className="w-5 h-5 text-red-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">4. Data Security</h2>
                </div>
                
                <p className="text-gray-700 leading-relaxed mb-3">
                  We implement appropriate technical and organizational security measures to protect your personal 
                  information against unauthorized access, alteration, disclosure, or destruction. These measures include:
                </p>
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                  <li>Encryption of sensitive data during transmission (SSL/TLS)</li>
                  <li>Secure password protection and authentication</li>
                  <li>Regular security audits and updates</li>
                  <li>Limited access to personal information by authorized personnel only</li>
                  <li>Regular backups and disaster recovery procedures</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-3">
                  However, no method of transmission over the internet or electronic storage is 100% secure. While we 
                  strive to protect your information, we cannot guarantee absolute security.
                </p>
              </div>

              {/* Cookies & Tracking */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Cookies & Tracking Technologies</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  We use cookies and similar tracking technologies to enhance your browsing experience, analyze website 
                  traffic, and understand user preferences. Cookies are small text files stored on your device.
                </p>
                <div className="space-y-2">
                  <p className="text-gray-700 leading-relaxed">
                    <strong>Essential Cookies:</strong> Required for website functionality and cannot be disabled
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    <strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    <strong>Marketing Cookies:</strong> Used to deliver personalized advertisements and content
                  </p>
                </div>
                <p className="text-gray-700 leading-relaxed mt-3">
                  You can control cookie preferences through your browser settings. Note that disabling cookies may 
                  affect website functionality.
                </p>
              </div>

              {/* Your Rights */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Your Privacy Rights</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  You have the following rights regarding your personal information:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li><strong>Access:</strong> Request a copy of the personal information we hold about you</li>
                  <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
                  <li><strong>Deletion:</strong> Request deletion of your personal information (subject to legal obligations)</li>
                  <li><strong>Opt-Out:</strong> Unsubscribe from marketing communications at any time</li>
                  <li><strong>Data Portability:</strong> Request transfer of your data to another service provider</li>
                  <li><strong>Restriction:</strong> Request restriction of processing in certain circumstances</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-3">
                  To exercise these rights, please contact us at support@stemway.in. We will respond to your request 
                  within 30 days.
                </p>
              </div>

              {/* Children's Privacy */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Children's Privacy</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Many of our students are minors (under 18 years). We take special care to protect children's privacy 
                  and comply with applicable children's privacy laws. We require parental consent before collecting 
                  personal information from children.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Parents/guardians have the right to review, update, or delete their child's information at any time. 
                  We encourage parents to be involved in their child's online activities and education.
                </p>
              </div>

              {/* Data Retention */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Data Retention</h2>
                <p className="text-gray-700 leading-relaxed">
                  We retain your personal information only for as long as necessary to fulfill the purposes outlined 
                  in this Privacy Policy, comply with legal obligations, resolve disputes, and enforce our agreements. 
                  When data is no longer needed, we will securely delete or anonymize it.
                </p>
              </div>

              {/* Third-Party Links */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Third-Party Links</h2>
                <p className="text-gray-700 leading-relaxed">
                  Our website may contain links to third-party websites. We are not responsible for the privacy practices 
                  or content of these external sites. We encourage you to review the privacy policies of any third-party 
                  sites you visit.
                </p>
              </div>

              {/* International Data Transfers */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. International Data Transfers</h2>
                <p className="text-gray-700 leading-relaxed">
                  Your information may be transferred to and maintained on servers located outside your state, province, 
                  country, or other governmental jurisdiction where data protection laws may differ. By using our services, 
                  you consent to such transfers.
                </p>
              </div>

              {/* Changes to Privacy Policy */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Changes to This Privacy Policy</h2>
                <p className="text-gray-700 leading-relaxed">
                  We may update this Privacy Policy from time to time to reflect changes in our practices or legal 
                  requirements. We will notify you of significant changes via email or website notice. The "Last Updated" 
                  date at the top indicates when this policy was last revised.
                </p>
              </div>

              {/* Contact Information */}
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                <div className="flex items-start space-x-3 mb-4">
                  <Shield className="w-6 h-6 text-purple-600 flex-shrink-0" />
                  <h2 className="text-2xl font-bold text-gray-900">Contact Us About Privacy</h2>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, 
                  please contact us:
                </p>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Privacy Officer:</strong> STEMway Privacy Team</p>
                  <p><strong>Email:</strong> support@stemway.in</p>
                  <p><strong>Phone:</strong> +91 9810239051 | +91 9818221626</p>
                  <p><strong>Address:</strong> 2nd Floor, Topsun Learnovative, Kings Mall, Rohini, Delhi</p>
                </div>
                <div className="mt-4">
                  <Button
                    onClick={() => onNavigate('contact')}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    Contact Privacy Team
                  </Button>
                </div>
              </div>

              {/* Acknowledgment */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <p className="text-sm text-gray-600 leading-relaxed">
                  By using STEMway's services, you acknowledge that you have read and understood this Privacy Policy 
                  and consent to the collection, use, and disclosure of your information as described herein.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
