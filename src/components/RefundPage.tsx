import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowLeft, RotateCcw, CheckCircle, XCircle, AlertCircle, Clock } from 'lucide-react';

interface RefundPageProps {
  onNavigate: (page: string) => void;
}

export function RefundPage({ onNavigate }: RefundPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-blue-50 py-16">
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
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <RotateCcw className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Refund & Cancellation Policy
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
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment to You</h2>
                <p className="text-gray-700 leading-relaxed">
                  At STEMway, we want you to be completely satisfied with your purchase. This Refund & Cancellation 
                  Policy outlines the conditions under which refunds and cancellations are processed. Please read 
                  this policy carefully before enrolling in any course or making a purchase.
                </p>
              </div>

              {/* Course Cancellation */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Course Cancellation by Students</h2>
                
                <div className="space-y-6">
                  {/* Full Refund */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <div className="flex items-start space-x-3 mb-3">
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">100% Refund Eligibility</h3>
                        <p className="text-gray-700 leading-relaxed mb-3">
                          You are eligible for a full refund (minus payment processing fees) if:
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                          <li>Cancellation is made at least <strong>7 days before</strong> the course start date</li>
                          <li>No course materials or kits have been shipped or opened</li>
                          <li>You have not accessed any online course content</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Partial Refund */}
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
                    <div className="flex items-start space-x-3 mb-3">
                      <Clock className="w-6 h-6 text-amber-600 flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">50% Refund Eligibility</h3>
                        <p className="text-gray-700 leading-relaxed mb-3">
                          You are eligible for a 50% refund if:
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                          <li>Cancellation is made between <strong>3-7 days before</strong> the course start date</li>
                          <li>Course materials have been shipped but not opened or used</li>
                          <li>Kits must be returned in original packaging within 3 days</li>
                        </ul>
                        <p className="text-sm text-amber-700 mt-3">
                          <strong>Note:</strong> Return shipping costs will be borne by the student.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* No Refund */}
                  <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <div className="flex items-start space-x-3 mb-3">
                      <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No Refund</h3>
                        <p className="text-gray-700 leading-relaxed mb-3">
                          Refunds will NOT be issued if:
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                          <li>Cancellation is made <strong>less than 3 days before</strong> the course start date</li>
                          <li>The course has already started or any classes have been attended</li>
                          <li>Course materials, kits, or tools have been opened, used, or damaged</li>
                          <li>Student is removed due to violation of our Terms & Conditions</li>
                          <li>More than 30 days have passed since the purchase</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Kit Returns */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Kit & Material Returns</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">
                    <strong>2.1 Unopened Kits:</strong> If you wish to return an unopened kit, you must notify us 
                    within 7 days of delivery. The kit must be in its original packaging with all seals intact. 
                    Return shipping costs will be borne by the student.
                  </p>
                  <p className="leading-relaxed">
                    <strong>2.2 Defective Items:</strong> If you receive a defective or damaged item, please contact 
                    us within 48 hours of delivery with photos. We will replace the defective item at no additional 
                    cost or issue a full refund.
                  </p>
                  <p className="leading-relaxed">
                    <strong>2.3 Missing Components:</strong> If your kit is missing any components listed in the 
                    course description, please notify us within 48 hours. We will ship the missing items at no charge.
                  </p>
                  <p className="leading-relaxed">
                    <strong>2.4 Wrong Item Received:</strong> If you receive an incorrect item, contact us immediately. 
                    We will arrange for the correct item to be shipped and provide a prepaid return label for the 
                    wrong item.
                  </p>
                </div>
              </div>

              {/* Course Cancellation by STEMway */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Course Cancellation by STEMway</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  In rare cases, STEMway may need to cancel a course due to insufficient enrollment, instructor 
                  unavailability, or unforeseen circumstances. In such cases:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>You will be notified at least 5 days before the scheduled start date (when possible)</li>
                  <li>You will receive a <strong>full 100% refund</strong> including all processing fees</li>
                  <li>Alternative course options or rescheduling will be offered</li>
                  <li>Any shipped materials must be returned for full refund (prepaid return label provided)</li>
                </ul>
              </div>

              {/* Refund Process */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Refund Processing</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">
                    <strong>4.1 How to Request a Refund:</strong> To request a refund, email us at support@stemway.in 
                    with your order number, name, and reason for cancellation. You can also call us at +91 9810239051.
                  </p>
                  <p className="leading-relaxed">
                    <strong>4.2 Processing Time:</strong> Once your refund request is approved, it will be processed 
                    within 7-10 business days. The refund will be credited to the original payment method.
                  </p>
                  <p className="leading-relaxed">
                    <strong>4.3 Payment Gateway Delays:</strong> Please note that it may take an additional 5-7 business 
                    days for the refund to reflect in your account, depending on your bank or payment provider.
                  </p>
                  <p className="leading-relaxed">
                    <strong>4.4 Processing Fees:</strong> Payment gateway processing fees (typically 2-3% of transaction) 
                    are non-refundable and will be deducted from your refund amount.
                  </p>
                </div>
              </div>

              {/* Rescheduling */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Course Rescheduling</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  If you cannot attend a course on the scheduled dates, you may request to reschedule to a future batch:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>Rescheduling requests must be made at least 5 days before the course start date</li>
                  <li>You can reschedule <strong>once free of charge</strong></li>
                  <li>Subsequent rescheduling requests may incur a ₹500 administrative fee</li>
                  <li>Rescheduling is subject to availability in future batches</li>
                  <li>Course fees paid remain valid for 6 months from the original enrollment date</li>
                </ul>
              </div>

              {/* Special Circumstances */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Special Circumstances</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">
                    <strong>6.1 Medical Emergencies:</strong> In case of medical emergencies (with valid documentation), 
                    we will work with you to reschedule the course or provide a pro-rated refund based on classes attended.
                  </p>
                  <p className="leading-relaxed">
                    <strong>6.2 Relocation:</strong> If you relocate to a different city, we will help you transfer 
                    to a batch in your new location (if available) or offer online alternatives.
                  </p>
                  <p className="leading-relaxed">
                    <strong>6.3 Force Majeure:</strong> In cases of natural disasters, pandemics, government restrictions, 
                    or other force majeure events, we will offer online alternatives, rescheduling, or pro-rated refunds.
                  </p>
                </div>
              </div>

              {/* Non-Refundable Items */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Non-Refundable Items</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  The following items are non-refundable:
                </p>
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                  <li>Opened or used course kits and materials</li>
                  <li>Digital content that has been downloaded or accessed</li>
                  <li>Consumable items (batteries, wires, tapes, etc.)</li>
                  <li>Custom or personalized items</li>
                  <li>Discounted or promotional items (unless defective)</li>
                  <li>Payment processing fees and shipping charges</li>
                </ul>
              </div>

              {/* Dispute Resolution */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Dispute Resolution</h2>
                <p className="text-gray-700 leading-relaxed">
                  If you are not satisfied with our refund decision, please contact our support team to discuss your 
                  concerns. We are committed to finding a fair resolution. If the matter cannot be resolved through 
                  discussion, it will be subject to the dispute resolution process outlined in our Terms & Conditions.
                </p>
              </div>

              {/* Important Notes */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex items-start space-x-3 mb-3">
                  <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">Important Notes</h2>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>All refund requests must be made in writing via email or through our contact form</li>
                      <li>Verbal refund requests will not be processed</li>
                      <li>Refunds will only be issued to the original payment method</li>
                      <li>Third-party payment refunds may take longer due to payment gateway processing times</li>
                      <li>STEMway reserves the right to modify this policy with 30 days notice</li>
                      <li>This policy applies to courses purchased after January 1, 2025</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <div className="flex items-start space-x-3 mb-4">
                  <RotateCcw className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <h2 className="text-2xl font-bold text-gray-900">Need Help with Refunds?</h2>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have questions about our refund policy or need to request a refund, please contact us:
                </p>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Email:</strong> support@stemway.in</p>
                  <p><strong>Phone:</strong> +91 9810239051 | +91 9818221626</p>
                  <p><strong>Address:</strong> 2nd Floor, Topsun Learnovative, Kings Mall, Rohini, Delhi</p>
                  <p><strong>Business Hours:</strong> Monday - Saturday, 10:00 AM - 6:00 PM IST</p>
                </div>
                <div className="mt-4 flex gap-3">
                  <Button
                    onClick={() => onNavigate('contact')}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Contact Support
                  </Button>
                  <Button
                    onClick={() => onNavigate('terms')}
                    variant="outline"
                  >
                    View Terms & Conditions
                  </Button>
                </div>
              </div>

              {/* Acknowledgment */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <p className="text-sm text-gray-600 leading-relaxed">
                  By enrolling in a course or making a purchase, you acknowledge that you have read, understood, and 
                  agree to this Refund & Cancellation Policy. This policy is part of our Terms & Conditions.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
