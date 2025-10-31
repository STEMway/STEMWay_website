import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowLeft, Truck, Package, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface ShippingPageProps {
  onNavigate: (page: string) => void;
}

export function ShippingPage({ onNavigate }: ShippingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 to-yellow-50 py-16">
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
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                <Truck className="w-8 h-8 text-orange-600" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Shipping & Delivery Information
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
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Kit Delivery</h2>
                <p className="text-gray-700 leading-relaxed">
                  At STEMway, we ensure that your course materials and learning kits reach you on time and in perfect 
                  condition. This page outlines our shipping policies, delivery timelines, and what to expect when you 
                  enroll in our courses.
                </p>
              </div>

              {/* Shipping Overview */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Package className="w-5 h-5 text-blue-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">1. What Gets Shipped?</h2>
                </div>
                
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">
                    When you enroll in a STEMway course, you receive a comprehensive learning kit that includes:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>Course-Specific Components:</strong> All electronic parts, sensors, motors, and materials listed in your course description</li>
                    <li><strong>Tools & Hardware:</strong> Essential tools like screwdrivers, cables, breadboards, and assembly hardware</li>
                    <li><strong>Learning Materials:</strong> Printed guides, instruction manuals, and project booklets</li>
                    <li><strong>Safety Equipment:</strong> Protective gear and safety components as needed</li>
                    <li><strong>Bonus Items:</strong> Stickers, certificates, and welcome materials</li>
                  </ul>
                  <p className="leading-relaxed mt-3">
                    All kits are carefully packed to ensure components arrive safely and are ready for hands-on learning.
                  </p>
                </div>
              </div>

              {/* Delivery Timeline */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">2. Delivery Timeline</h2>
                </div>
                
                <div className="space-y-4">
                  {/* Local Delivery */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <MapPin className="w-5 h-5 text-green-600 mr-2" />
                      Delhi NCR (Local Delivery)
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                      <li><strong>Processing Time:</strong> 1-2 business days</li>
                      <li><strong>Delivery Time:</strong> 1-3 business days</li>
                      <li><strong>Total Time:</strong> 2-5 business days from enrollment</li>
                      <li><strong>Delivery Option:</strong> Hand delivery or courier service available</li>
                    </ul>
                  </div>

                  {/* Metro Cities */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <MapPin className="w-5 h-5 text-blue-600 mr-2" />
                      Metro Cities (Mumbai, Bangalore, Chennai, Kolkata, etc.)
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                      <li><strong>Processing Time:</strong> 1-2 business days</li>
                      <li><strong>Delivery Time:</strong> 3-5 business days</li>
                      <li><strong>Total Time:</strong> 4-7 business days from enrollment</li>
                      <li><strong>Shipping Partner:</strong> Professional courier services (DTDC, Delhivery, Blue Dart)</li>
                    </ul>
                  </div>

                  {/* Other Cities */}
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <MapPin className="w-5 h-5 text-amber-600 mr-2" />
                      Other Cities & Towns
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                      <li><strong>Processing Time:</strong> 1-2 business days</li>
                      <li><strong>Delivery Time:</strong> 5-10 business days</li>
                      <li><strong>Total Time:</strong> 6-12 business days from enrollment</li>
                      <li><strong>Shipping Partner:</strong> India Post or courier services</li>
                    </ul>
                  </div>

                  {/* Remote Areas */}
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <MapPin className="w-5 h-5 text-purple-600 mr-2" />
                      Remote & Hill Stations
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                      <li><strong>Processing Time:</strong> 1-2 business days</li>
                      <li><strong>Delivery Time:</strong> 10-15 business days</li>
                      <li><strong>Total Time:</strong> 11-17 business days from enrollment</li>
                      <li><strong>Additional Charges:</strong> May apply for remote locations</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start space-x-3 mt-4">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-800">
                    <strong>Important:</strong> We recommend enrolling at least 10-15 days before the course start 
                    date to ensure timely delivery of your course kit.
                  </p>
                </div>
              </div>

              {/* Shipping Costs */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Shipping Costs</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">
                    <strong>3.1 Free Shipping:</strong> We offer free shipping on all course enrollments within India 
                    for orders above ₹3,000. This covers most of our courses.
                  </p>
                  <p className="leading-relaxed">
                    <strong>3.2 Standard Shipping:</strong> For orders below ₹3,000 or standalone kit purchases, 
                    shipping charges will be calculated based on weight and destination during checkout.
                  </p>
                  <p className="leading-relaxed">
                    <strong>3.3 Express Shipping:</strong> If you need faster delivery, express shipping options are 
                    available at checkout for an additional fee (₹200-500 depending on location).
                  </p>
                  <p className="leading-relaxed">
                    <strong>3.4 International Shipping:</strong> Currently, we only ship within India. International 
                    shipping options are coming soon.
                  </p>
                </div>
              </div>

              {/* Tracking & Updates */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Order Tracking & Updates</h2>
                <div className="space-y-3 text-gray-700">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="leading-relaxed mb-2">
                        <strong>Order Confirmation:</strong> You'll receive an email confirmation within 24 hours of 
                        enrollment with order details and expected delivery date.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="leading-relaxed mb-2">
                        <strong>Shipment Notification:</strong> Once your kit is shipped, you'll receive a tracking 
                        number via email and SMS.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="leading-relaxed mb-2">
                        <strong>Real-Time Tracking:</strong> Track your shipment in real-time using the tracking number 
                        on the courier company's website.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="leading-relaxed mb-2">
                        <strong>Delivery Updates:</strong> You'll receive SMS/email updates at key stages: shipped, 
                        in-transit, out for delivery, and delivered.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Process */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Delivery Process</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">
                    <strong>5.1 Address Verification:</strong> Please ensure your delivery address is complete and 
                    accurate. Our team may call to verify the address before shipping.
                  </p>
                  <p className="leading-relaxed">
                    <strong>5.2 Delivery Attempts:</strong> The courier will make 2-3 delivery attempts. If unsuccessful, 
                    the package will be held at the local courier office for pickup.
                  </p>
                  <p className="leading-relaxed">
                    <strong>5.3 Signature Required:</strong> A signature is required upon delivery to confirm receipt. 
                    Please ensure someone is available to receive the package.
                  </p>
                  <p className="leading-relaxed">
                    <strong>5.4 Inspection:</strong> We encourage you to inspect the package in front of the delivery 
                    person. Report any visible damage immediately.
                  </p>
                  <p className="leading-relaxed">
                    <strong>5.5 Safe Delivery:</strong> If you're unavailable, you can authorize someone else to receive 
                    the package or request the courier to leave it at a safe location (at your own risk).
                  </p>
                </div>
              </div>

              {/* Damaged or Lost Shipments */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Damaged, Lost, or Delayed Shipments</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">
                    <strong>6.1 Damaged Packages:</strong> If your package arrives damaged, do not accept it. Take photos 
                    and contact us immediately at support@stemway.in. We will ship a replacement at no additional cost.
                  </p>
                  <p className="leading-relaxed">
                    <strong>6.2 Missing Components:</strong> If any components are missing from your kit, notify us within 
                    48 hours with photos of the contents. We'll ship the missing items free of charge.
                  </p>
                  <p className="leading-relaxed">
                    <strong>6.3 Lost Shipments:</strong> If your tracking shows "delivered" but you haven't received it, 
                    contact us within 48 hours. We'll investigate with the courier and ship a replacement if needed.
                  </p>
                  <p className="leading-relaxed">
                    <strong>6.4 Delayed Deliveries:</strong> If your shipment is delayed beyond the estimated delivery 
                    date, please contact us. We'll track the shipment and expedite delivery or arrange an alternative.
                  </p>
                </div>
              </div>

              {/* Address Changes */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Address Changes & Modifications</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">
                    <strong>Before Shipping:</strong> You can change your delivery address anytime before the kit is 
                    shipped. Contact us at support@stemway.in with your updated address.
                  </p>
                  <p className="leading-relaxed">
                    <strong>After Shipping:</strong> Once shipped, address changes are difficult but may be possible 
                    depending on courier policies. Additional charges may apply. Contact us immediately.
                  </p>
                  <p className="leading-relaxed">
                    <strong>Returned Shipments:</strong> If a shipment is returned due to incorrect address or delivery 
                    failure, we'll contact you to arrange re-shipment. Re-shipping charges may apply.
                  </p>
                </div>
              </div>

              {/* Pickup Option */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Self-Pickup Option</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  If you're located in Delhi NCR, you can choose to pick up your course kit from our center:
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">STEMway Learning Center</h3>
                  <div className="space-y-2 text-gray-700">
                    <p><strong>Address:</strong> 2nd Floor, Topsun Learnovative, Kings Mall, Rohini, Delhi</p>
                    <p><strong>Pickup Hours:</strong> Monday - Saturday, 10:00 AM - 6:00 PM</p>
                    <p><strong>Processing Time:</strong> Kits ready for pickup within 24-48 hours</p>
                    <p><strong>Requirements:</strong> Valid ID and order confirmation email</p>
                  </div>
                  <p className="text-sm text-blue-700 mt-3">
                    <strong>Note:</strong> Please call ahead to confirm your kit is ready for pickup.
                  </p>
                </div>
              </div>

              {/* Contact for Shipping Issues */}
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                <div className="flex items-start space-x-3 mb-4">
                  <Truck className="w-6 h-6 text-orange-600 flex-shrink-0" />
                  <h2 className="text-2xl font-bold text-gray-900">Need Help with Shipping?</h2>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have questions about shipping, tracking, or delivery, our support team is here to help:
                </p>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Email:</strong> support@stemway.in</p>
                  <p><strong>Phone:</strong> +91 9810239051 | +91 9818221626</p>
                  <p><strong>WhatsApp:</strong> +91 9810239051 (for quick queries)</p>
                  <p><strong>Support Hours:</strong> Monday - Saturday, 10:00 AM - 6:00 PM IST</p>
                </div>
                <div className="mt-4">
                  <Button
                    onClick={() => onNavigate('contact')}
                    className="bg-orange-600 hover:bg-orange-700"
                  >
                    Contact Shipping Support
                  </Button>
                </div>
              </div>

              {/* Acknowledgment */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <p className="text-sm text-gray-600 leading-relaxed">
                  We make every effort to ensure your course kit reaches you on time and in perfect condition. For the 
                  best experience, please provide accurate address information and stay available during the estimated 
                  delivery window. Thank you for choosing STEMway!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
