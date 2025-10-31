import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowLeft, FileText, Shield, AlertCircle } from 'lucide-react';

interface TermsPageProps {
  onNavigate: (page: string) => void;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-16">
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
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Terms & Conditions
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
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to STEMway</h2>
                <p className="text-gray-700 leading-relaxed">
                  These Terms and Conditions ("Terms") govern your use of the STEMway website and services. 
                  By accessing or using our services, you agree to be bound by these Terms. Please read them 
                  carefully before enrolling in any course or purchasing any products.
                </p>
              </div>

              {/* Acceptance of Terms */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  By registering for courses, purchasing products, or using any STEMway services, you acknowledge 
                  that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  If you are enrolling a minor (under 18 years), you represent that you are the parent or legal 
                  guardian and have the authority to agree to these Terms on their behalf.
                </p>
              </div>

              {/* Course Enrollment */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Course Enrollment & Access</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">
                    <strong>2.1 Eligibility:</strong> Our courses are designed for students in specific grade levels 
                    as mentioned in each course description. We recommend enrolling students in age-appropriate courses.
                  </p>
                  <p className="leading-relaxed">
                    <strong>2.2 Course Duration:</strong> Each course has a specified duration (typically 10 days). 
                    Students are expected to attend all scheduled sessions unless prior arrangements are made.
                  </p>
                  <p className="leading-relaxed">
                    <strong>2.3 Course Materials:</strong> All course materials, kits, and tools provided remain the 
                    property of the student after course completion. Kits include components as listed in the course 
                    description and may vary based on availability.
                  </p>
                  <p className="leading-relaxed">
                    <strong>2.4 Course Modifications:</strong> STEMway reserves the right to modify course content, 
                    schedule, or instructors if necessary. We will notify enrolled students of any significant changes.
                  </p>
                </div>
              </div>

              {/* Payment Terms */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Payment Terms</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">
                    <strong>3.1 Pricing:</strong> All prices are listed in Indian Rupees (₹) and include applicable taxes. 
                    Prices are subject to change without prior notice, but enrolled students will be charged the price 
                    displayed at the time of enrollment.
                  </p>
                  <p className="leading-relaxed">
                    <strong>3.2 Payment Methods:</strong> We accept online payments through UPI, credit/debit cards, 
                    net banking, and other digital payment methods. Cash payments may be accepted at our physical location.
                  </p>
                  <p className="leading-relaxed">
                    <strong>3.3 Payment Schedule:</strong> Full payment is required at the time of enrollment unless 
                    otherwise specified. Partial payment plans may be available for certain courses - please contact 
                    us for details.
                  </p>
                  <p className="leading-relaxed">
                    <strong>3.4 Failed Payments:</strong> If a payment fails or is declined, your enrollment may be 
                    temporarily suspended until payment is received.
                  </p>
                </div>
              </div>

              {/* Refund & Cancellation */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Refund & Cancellation Policy</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Please refer to our detailed <button 
                    onClick={() => onNavigate('refund')}
                    className="text-blue-600 hover:underline font-medium"
                  >
                    Refund Policy
                  </button> for complete information about cancellations and refunds.
                </p>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-800">
                    <strong>Important:</strong> Refund requests must be submitted within the specified timeframe. 
                    Kits cannot be returned after opening or use.
                  </p>
                </div>
              </div>

              {/* User Conduct */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. User Conduct & Responsibilities</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">
                    <strong>5.1 Appropriate Behavior:</strong> Students are expected to maintain respectful behavior 
                    during classes and interactions with instructors and peers. Disruptive behavior may result in 
                    removal from the course without refund.
                  </p>
                  <p className="leading-relaxed">
                    <strong>5.2 Safety:</strong> Students must follow all safety instructions when working with 
                    electronic components, tools, and equipment. STEMway is not liable for injuries resulting from 
                    misuse of materials or failure to follow safety guidelines.
                  </p>
                  <p className="leading-relaxed">
                    <strong>5.3 Account Security:</strong> You are responsible for maintaining the confidentiality 
                    of your account credentials and for all activities under your account.
                  </p>
                  <p className="leading-relaxed">
                    <strong>5.4 Intellectual Property:</strong> Course materials, videos, and content are protected 
                    by copyright. You may not reproduce, distribute, or share course materials without written permission.
                  </p>
                </div>
              </div>

              {/* Intellectual Property */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Intellectual Property Rights</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  All content on the STEMway website and in our courses, including text, graphics, logos, videos, 
                  software, and course materials, are the property of STEMway or its licensors and are protected 
                  by Indian and international copyright laws.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Students are granted a limited, non-exclusive, non-transferable license to access and use course 
                  materials solely for personal educational purposes.
                </p>
              </div>

              {/* Limitation of Liability */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Limitation of Liability</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">
                    STEMway provides educational services and materials "as is" without warranties of any kind. 
                    While we strive for accuracy and quality, we do not guarantee specific learning outcomes or results.
                  </p>
                  <p className="leading-relaxed">
                    STEMway shall not be liable for any indirect, incidental, special, consequential, or punitive 
                    damages arising from your use of our services, including but not limited to loss of data, 
                    equipment damage, or personal injury from improper use of materials.
                  </p>
                  <p className="leading-relaxed">
                    Our total liability for any claim arising from these Terms or our services shall not exceed 
                    the amount you paid for the specific course or service.
                  </p>
                </div>
              </div>

              {/* Privacy & Data Protection */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Privacy & Data Protection</h2>
                <p className="text-gray-700 leading-relaxed">
                  We are committed to protecting your privacy. Please review our <button 
                    onClick={() => onNavigate('privacy')}
                    className="text-blue-600 hover:underline font-medium"
                  >
                    Privacy Policy
                  </button> to understand how we collect, use, and protect your personal information.
                </p>
              </div>

              {/* Modifications to Terms */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Modifications to Terms</h2>
                <p className="text-gray-700 leading-relaxed">
                  STEMway reserves the right to modify these Terms at any time. We will notify users of significant 
                  changes via email or website notice. Continued use of our services after modifications constitutes 
                  acceptance of the updated Terms.
                </p>
              </div>

              {/* Termination */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Termination</h2>
                <p className="text-gray-700 leading-relaxed">
                  We reserve the right to suspend or terminate your access to our services at any time for violation 
                  of these Terms, fraudulent activity, or other conduct we deem inappropriate. Upon termination, 
                  your right to access course materials will cease immediately.
                </p>
              </div>

              {/* Governing Law */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Governing Law & Jurisdiction</h2>
                <p className="text-gray-700 leading-relaxed">
                  These Terms shall be governed by and construed in accordance with the laws of India. Any disputes 
                  arising from these Terms or our services shall be subject to the exclusive jurisdiction of the 
                  courts in Delhi, India.
                </p>
              </div>

              {/* Contact Information */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex items-start space-x-3 mb-4">
                  <Shield className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  <h2 className="text-2xl font-bold text-gray-900">Contact Us</h2>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have any questions about these Terms & Conditions, please contact us:
                </p>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Email:</strong> support@stemway.in</p>
                  <p><strong>Phone:</strong> +91 9810239051 | +91 9818221626</p>
                  <p><strong>Address:</strong> 2nd Floor, Topsun Learnovative, Kings Mall, Rohini, Delhi</p>
                </div>
                <div className="mt-4">
                  <Button
                    onClick={() => onNavigate('contact')}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Contact Support
                  </Button>
                </div>
              </div>

              {/* Acknowledgment */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <p className="text-sm text-gray-600 leading-relaxed">
                  By using STEMway's services, you acknowledge that you have read and understood these Terms & Conditions 
                  and agree to be bound by them. These Terms constitute the entire agreement between you and STEMway 
                  regarding your use of our services.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
