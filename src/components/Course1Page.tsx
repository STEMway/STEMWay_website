import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Clock, Users, BookOpen, Star, CheckCircle, Award, Package, Zap, AlertCircle, Lightbulb, FileText, Cpu, Layers, Bell, Wrench, ShieldCheck, Search, Target } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { FloatingGear, FloatingLightbulb, FloatingRobot, FloatingCircuit, FloatingLED, FloatingBattery, FloatingResistor } from './FunDecorations';

interface Course1PageProps {
  onNavigate: (page: string, data?: any) => void;
}

export function Course1Page({ onNavigate }: Course1PageProps) {
  const course = {
    id: '1',
    title: 'From Zero to Circuit Hero',
    description: 'Learn fundamental electronics concepts through hands-on experiments with LEDs, resistors, and simple circuits.',
    fullDescription: 'Embark on an exciting journey into the world of electronics! This beginner-friendly course is designed for young minds eager to understand how electronic devices work. Through hands-on experiments and interactive projects, students will discover the magic behind circuits, learn to work with components, and build their own functional electronic projects. Our expert instructors guide students step-by-step, making complex concepts easy to understand and fun to learn.',
    // instructor: 'Mr. Kunal Sharma',
    duration: '7 days',
    level: 'Beginner' as const,
    // price: 3999,
    // originalPrice: 4999,
    image: 'https://github.com/STEMway/website/blob/main/1.png?raw=true',
    category: 'Electronics',
    rating: 4.8,
    students: 8,
    lessons: 7,
    handsOnProjects: 5,
    classGroup: '8-11 years',
  };

  const deliverables = {
    courses: [
      'Understanding Electricity Fundamentals - Learn about voltage, current, and resistance',
      'Circuit Theory Basics - Master series and parallel circuits',
      'LED Projects Module - Create colorful LED patterns and displays',
      'Resistor Color Code Workshop - Decode and use resistors effectively',
      'Colour Mixing - Science infused with electronics to learn mixing of colors',
      'Simple Alarm Systems - Build functional security circuits',
      'What are insulators and conductors - Material that conduct electricity',
      'Electronics Safety & Best Practices - Work safely with electronic components',
    ],
    kits: [
      'Complete Electronics Starter Kit with premium components',
      'Custom PCB build solely for project development',
      'Multi Color LEDs - Red, Green, Blue, Yellow, White',
      'Resistor Set - All standard values included',
      'Basic Components - Buzzer and more',
      'Battery Holder & 9V Batteries (2 pieces)',
      'Push Button Switches (10 pieces)',
      'Digital Multimeter for measurements',
      'Buzzer Module (5 pieces) for sound projects',
      'Component Storage Box for organization',
    ],
  };

  const whatYouWillLearn = [
    { text: 'Understanding voltage, current, and resistance (Ohm\'s Law)', icon: Lightbulb, color: 'text-yellow-600', bgColor: 'bg-yellow-50', cardBg: 'bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50' },
    { text: 'Reading and creating circuit diagrams and schematics', icon: FileText, color: 'text-blue-600', bgColor: 'bg-blue-50', cardBg: 'bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50' },
    { text: 'Working with breadboards and prototyping', icon: Cpu, color: 'text-purple-600', bgColor: 'bg-purple-50', cardBg: 'bg-gradient-to-br from-purple-50 via-violet-50 to-fuchsia-50' },
    { text: 'Building LED circuits with different configurations', icon: Zap, color: 'text-orange-600', bgColor: 'bg-orange-50', cardBg: 'bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50' },
    { text: 'Understanding series and parallel circuits', icon: Layers, color: 'text-green-600', bgColor: 'bg-green-50', cardBg: 'bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50' },
    { text: 'Creating simple alarm systems and buzzers', icon: Bell, color: 'text-red-600', bgColor: 'bg-red-50', cardBg: 'bg-gradient-to-br from-red-50 via-rose-50 to-pink-50' },
    { text: 'Using a multimeter for testing and troubleshooting', icon: Wrench, color: 'text-cyan-600', bgColor: 'bg-cyan-50', cardBg: 'bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50' },
    { text: 'Safety practices in electronics', icon: ShieldCheck, color: 'text-indigo-600', bgColor: 'bg-indigo-50', cardBg: 'bg-gradient-to-br from-indigo-50 via-blue-50 to-sky-50' },
    { text: 'Component identification and proper usage', icon: Search, color: 'text-pink-600', bgColor: 'bg-pink-50', cardBg: 'bg-gradient-to-br from-pink-50 via-rose-50 to-red-50' },
    { text: 'Problem-solving through hands-on experimentation', icon: Target, color: 'text-teal-600', bgColor: 'bg-teal-50', cardBg: 'bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50' },
  ];

  const courseHighlights = [
    'Live interactive sessions with expert instructors',
    'Hands-on projects after every lesson',
    'Personal electronics kit shipped to your home',
    'Certificate of completion recognized by schools',
    'Lifetime access to all course materials',
    'Access to exclusive online community',
  ];

  const discount = course.originalPrice ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50 py-16 overflow-hidden">
        {/* Fun decorative elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hidden lg:block">
            <div className="absolute top-10 left-10 opacity-40">
              <FloatingLED />
            </div>
            <div className="absolute top-20 right-20 opacity-50">
              <FloatingRobot />
            </div>
            <div className="absolute bottom-10 left-1/4 opacity-40">
              <FloatingBattery />
            </div>
            <div className="absolute bottom-20 right-1/4 opacity-50">
              <FloatingResistor />
            </div>
            <div className="absolute top-1/2 right-10 opacity-30">
              <FloatingGear size={60} color="#fb923c" />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <Button
              variant="outline"
              onClick={() => onNavigate('courses')}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Courses</span>
            </Button>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left: Course Image and Quick Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={course.image}
                  alt={course.title}
                  className="w-full h-auto"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {discount > 0 && (
                    <Badge className="bg-red-500 text-white border-red-600 text-lg px-4 py-1">
                      {discount}% OFF
                    </Badge>
                  )}
                  <Badge className="bg-green-100 text-green-700 border-green-200 text-lg px-4 py-1">
                    {course.level}
                  </Badge>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <Card>
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-2xl font-bold text-gray-900">{course.students.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Students Enrolled</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2 fill-yellow-500" />
                    <p className="text-2xl font-bold text-gray-900">{course.rating}</p>
                    <p className="text-sm text-gray-600">Course Rating</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <BookOpen className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-gray-900">{course.lessons}</p>
                    <p className="text-sm text-gray-600">Video Lessons</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Zap className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-gray-900">{course.handsOnProjects}</p>
                    <p className="text-sm text-gray-600">Hands-on Projects</p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>

            {/* Right: Course Details */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="secondary" className="mb-4">
                {course.category}
              </Badge>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {course.title}
              </h1>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                {course.fullDescription}
              </p>

              {/* Course Meta Info */}
              <div className="flex flex-wrap gap-6 mb-6 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4" />
                  <span>{course.classGroup} Class</span>
                </div>
              </div>

              {/* Age Group Note */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-400 rounded-lg p-4 mb-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      <strong className="text-blue-900">Age Flexibility:</strong> While this course is designed for {course.classGroup} class students, 
                      we welcome learners of all ages! If you believe your child is ready for this course or interested in the content, 
                      they are absolutely welcome to enroll regardless of their current grade level. Learning has no age limits! 🚀
                    </p>
                  </div>
                </div>
              </div>

              {/* Pricing */}
              <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-200 mb-6">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      {/* <p className="text-sm text-gray-600 mb-1">Course Fee</p> */}
                      <div className="flex items-center space-x-3">
                        {/* <span className="text-3xl font-bold text-primary">₹{course.price}</span> */}
                        {course.originalPrice && (
                          <span className="text-lg text-gray-500 line-through">₹{course.originalPrice}</span>
                        )}
                      </div>
                    </div>
                    {discount > 0 && (
                      <Badge className="bg-red-500 text-white text-lg px-4 py-2">
                        Save {discount}%
                      </Badge>
                    )}
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      size="lg"
                      className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                      onClick={() => onNavigate('contact', { courseTitle: course.title })}
                    >
                      Enroll Now
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>

            </motion.div>
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What You'll Learn
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Master essential electronics concepts through hands-on practice
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-4">
            {whatYouWillLearn.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <Card className={`${item.cardBg} hover:shadow-xl transition-all duration-300 h-full border-2 hover:border-blue-300`}>
                    <CardContent className="p-5">
                      <div className="flex items-start space-x-4">
                        <div className={`${item.bgColor} p-3 rounded-lg flex-shrink-0 shadow-sm`}>
                          <IconComponent className={`w-6 h-6 ${item.color}`} />
                        </div>
                        <span className="text-sm text-gray-700 leading-relaxed pt-1">{item.text}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Course Highlights */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Course Highlights
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to succeed in your electronics learning journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courseHighlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-cyan-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-3">
                      <div className="bg-gradient-to-br from-cyan-100 to-blue-100 p-2 rounded-lg flex-shrink-0">
                        <Star className="w-5 h-5 text-cyan-600 fill-cyan-600" />
                      </div>
                      <span className="text-sm text-gray-700 leading-relaxed">{highlight}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Your Electronics Journey?
            </h2>
            <p className="text-xl mb-8 text-cyan-100">
              Join {course.students.toLocaleString()}+ students already learning electronics with us!
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-6"
                onClick={() => onNavigate('contact', { courseTitle: course.title })}
              >
                <span className="mr-2">Enroll Now</span>
                <ArrowLeft className="w-5 h-5 rotate-180" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
