import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { MapPin, Phone, Mail, Clock, MessageCircle, Building, Heart, Smile, CreditCard } from 'lucide-react';
import { motion } from 'motion/react';
import { FloatingRobot, FloatingGear, AnimatedCloud } from './FunDecorations';
import { supabase } from "../supabaseClient";

interface ContactPageProps {
  preSelectedCourse?: string;
}

const allCourses = [
  'From Zero to Circuit Hero',
  'Robotics Launchpad',
  'Modern Day Python and ML',
  'BYOD (Build your own Drone)',
  'STEM : Reason behind Science',
  'Science Laboratory Techniques',
  'STEM + Robotronics',
  // 'Artificial Intelligence & Machine Learning',
  // 'Advanced Robotics & Autonomous Systems',
  // 'Web Development & IoT Integration',
  // 'Embedded Systems Design',
  // 'Entrepreneurship in Technology',
];

export function ContactPage({ preSelectedCourse }: ContactPageProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    contactNumber: '',
    address: '',
    studentAge: '',
    studentClass: '',
    courseInterested: preSelectedCourse || '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setIsSubmitting(true);
    
  //   // Simulate form submission
  //   await new Promise(resolve => setTimeout(resolve, 2000));
    
  //   setIsSubmitting(false);
  //   setIsSubmitted(true);
    
  //   // Reset form after 3 seconds
  //   setTimeout(() => {
  //     setIsSubmitted(false);
  //     setFormData({
  //       firstName: '',
  //       lastName: '',
  //       contactNumber: '',
  //       address: '',
  //       studentAge: '',
  //       studentClass: '',
  //       courseInterested: '',
  //     });
  //   }, 3000);
  // };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  // 1️⃣ Insert data into Supabase
  const { data, error } = await supabase
    .from('enrollments')
    .insert([
      {
        first_name: formData.firstName,
        last_name: formData.lastName,
        contact_number: formData.contactNumber,
        address: formData.address,
        student_age: parseInt(formData.studentAge),
        student_class: formData.studentClass,
        course_interested: formData.courseInterested,
      },
    ]);

  if (error) {
    console.error('Error inserting data:', error);
    alert('Something went wrong while saving your form. Please try again.');
    setIsSubmitting(false);
    return;
  }

  console.log('✅ Form saved to Supabase:', data);

  // 2️⃣ Call Supabase Edge Function to send email
  try {
    const response = await fetch(
      'https://YOUR_PROJECT.supabase.co/functions/v1/send-email',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          name: `${formData.firstName} ${formData.lastName}`,
          age: formData.studentAge,
          studentClass: formData.studentClass,
          course: formData.courseInterested,
        }),
      }
    );

    if (!response.ok) throw new Error('Failed to send email');
    console.log('📧 Email sent successfully');
  } catch (emailError) {
    console.error('❌ Error sending email:', emailError);
  }

  // 3️⃣ Mark as submitted and reset form
  setIsSubmitted(true);
  setIsSubmitting(false);

  setTimeout(() => {
    setIsSubmitted(false);
    setFormData({
      firstName: '',
      lastName: '',
      contactNumber: '',
      address: '',
      studentAge: '',
      studentClass: '',
      courseInterested: '',
    });
  }, 3000);
};






  const handlePayment = () => {
    alert('Payment gateway will be integrated here. This will redirect to a secure payment page.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50">
      {/* Header with Fun Elements */}
      <section className="relative bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 py-16 overflow-hidden">
        {/* Floating decorations */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-10 right-10 opacity-50">
            <FloatingRobot />
          </div>
          <div className="absolute bottom-10 left-10 opacity-40">
            <FloatingGear size={60} color="#22d3ee" />
          </div>
          <AnimatedCloud delay={0} />
          <motion.div
            className="absolute top-1/2 left-1/4"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Heart className="w-16 h-16 text-pink-300 opacity-40" fill="currentColor" />
          </motion.div>
          <motion.div
            className="absolute top-20 left-1/2"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 360],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Smile className="w-12 h-12 text-yellow-400 opacity-30" />
          </motion.div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="inline-flex items-center gap-2 mb-4"
            >
              <Badge className="text-lg px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                📚 Enroll in Our Courses
              </Badge>
            </motion.div>
            
            <motion.h1 
              className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Start Your{' '}
              <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                Learning Journey
              </span>
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-600 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Fill in the details below to enroll in our hands-on STEM courses. 
              We'll get back to you within 24 hours! 🎉
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Enrollment Form */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-center">Course Enrollment Form</CardTitle>
              <p className="text-center text-gray-600 mt-2">Please provide your details to enroll</p>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Thank you for enrolling!
                  </h3>
                  <p className="text-gray-600">
                    We'll contact you within 24 hours to complete the enrollment process.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Parent/Guardian Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Parent/Guardian Information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                          First Name *
                        </label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                          placeholder="John"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name *
                        </label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange('lastName', e.target.value)}
                          placeholder="Doe"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Contact Details */}
                  <div>
                    <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700 mb-2">
                      Contact Number *
                    </label>
                    <Input
                      id="contactNumber"
                      type="tel"
                      value={formData.contactNumber}
                      onChange={(e) => handleInputChange('contactNumber', e.target.value)}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                      Address *
                    </label>
                    <Textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      placeholder="Enter your complete address"
                      rows={3}
                      required
                    />
                  </div>

                  {/* Student Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Student Information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="studentAge" className="block text-sm font-medium text-gray-700 mb-2">
                          Age of the Student *
                        </label>
                        <Input
                          id="studentAge"
                          type="number"
                          value={formData.studentAge}
                          onChange={(e) => handleInputChange('studentAge', e.target.value)}
                          placeholder="12"
                          min="6"
                          max="20"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="studentClass" className="block text-sm font-medium text-gray-700 mb-2">
                          Class of the Student *
                        </label>
                        <Select value={formData.studentClass} onValueChange={(value) => handleInputChange('studentClass', value)} required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select class" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="6th">6th Class</SelectItem>
                            <SelectItem value="7th">7th Class</SelectItem>
                            <SelectItem value="8th">8th Class</SelectItem>
                            <SelectItem value="9th">9th Class</SelectItem>
                            <SelectItem value="10th">10th Class</SelectItem>
                            <SelectItem value="11th">11th Class</SelectItem>
                            <SelectItem value="12th">12th Class</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Course Selection */}
                  <div>
                    <label htmlFor="courseInterested" className="block text-sm font-medium text-gray-700 mb-2">
                      Which course are you interested in? *
                    </label>
                    <Select value={formData.courseInterested} onValueChange={(value) => handleInputChange('courseInterested', value)} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a course" />
                      </SelectTrigger>
                      <SelectContent>
                        {allCourses.map((course) => (
                          <SelectItem key={course} value={course}>
                            {course}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button 
                      type="submit" 
                      size="lg"
                      disabled={isSubmitting}
                      className="flex-1"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Enrollment'}
                    </Button>
                    {/* <Button 
                      type="button"
                      size="lg"
                      variant="outline"
                      onClick={handlePayment}
                      className="flex-1 border-2 border-primary text-primary hover:bg-primary hover:text-white"
                    >
                      <CreditCard className="w-5 h-5 mr-2" />
                      Make Payment
                    </Button> */}
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Company Information */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Visit Us or Get in Touch
            </h2>
            <p className="text-lg text-gray-600">
              We're here to help you with any questions about our courses
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Office Address */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-2 hover:border-purple-200">
                <CardContent className="p-6 text-center">
                  <motion.div 
                    className="w-14 h-14 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <MapPin className="w-7 h-7" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Office Address</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    2nd Floor, Kings Mall,<br />
                    Rohini West,<br />
                    Delhi - 110085, India
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-2 hover:border-green-200">
                <CardContent className="p-6 text-center">
                  <motion.div 
                    className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Phone className="w-7 h-7" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Contact Numbers</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    +91 98102 39051<br />
                    +91 98182 21626
                  </p>
                  <p className="text-xs text-gray-500 mt-2">Mon-Sat: 10AM-6PM IST</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-2 hover:border-blue-200">
                <CardContent className="p-6 text-center">
                  <motion.div 
                    className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Mail className="w-7 h-7" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Email Address</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    support@stemway.in
                  </p>
                  <p className="text-xs text-gray-500 mt-2">We respond within 24 hours</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Working Hours */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-2 hover:border-orange-200">
                <CardContent className="p-6 text-center">
                  <motion.div 
                    className="w-14 h-14 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Clock className="w-7 h-7" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Working Hours</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Monday - Saturday<br />
                    10:00 AM - 6:00 PM IST
                  </p>
                  <p className="text-xs text-gray-500 mt-2">Sunday: Closed</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Additional Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-200">
              <CardContent className="p-8 text-center">
                <Building className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Need More Information?
                </h3>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                  Feel free to visit our office or reach out to us via phone or email. 
                  Our team is always ready to help you choose the right course for your child!
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Badge className="bg-primary text-white px-4 py-2">
                    Free Consultation Available
                  </Badge>
                  <Badge className="bg-green-600 text-white px-4 py-2">
                    Demo Classes Available
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
