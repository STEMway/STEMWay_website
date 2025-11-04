import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Clock, Users, BookOpen, Star, CheckCircle, Award, Package, Zap, AlertCircle, Bot, Code, Wrench, Cog, Lightbulb, Radio, GitBranch, Target, ShieldCheck, Rocket, Cpu } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { FloatingGear, FloatingRobot, FloatingCircuit, FloatingCar, FloatingArduino } from './FunDecorations';

interface Course2PageProps {
  onNavigate: (page: string, data?: any) => void;
}

export function Course2Page({ onNavigate }: Course2PageProps) {
  const course = {
    id: '2',
    title: 'Robotics Launchpad',
    description: 'Explore how robots work in real world, make your own small bot too.',
    fullDescription: 'Step into the fascinating world of robotics where imagination meets engineering! Learn how robots actually work in real worl, how they sense and work around us !',
    // instructor: 'Mr. Kritik Bhatia',
    duration: '7 days',
    level: 'Beginner' as const,
    // price: 4499,
    image: 'https://github.com/STEMway/website/blob/main/2.png?raw=true',
    category: 'Engineering',
    rating: 4.7,
    students: 10,
    lessons: 25,
    handsOnProjects: 15,
    classGroup: '8-11 years',
  };

  const deliverables = {
    courses: [
      'Introduction to Robotics - History and fundamentals of robotics',
      'Mechanical Engineering Basics - Understanding gears, motors, and mechanisms',
      'Sensors and Actuators - Learn how robots sense and interact with the world',
      'Motor Control Fundamentals - Master DC motors and servo motors',
      'Basic Programming for Robots - Code your robot to move and respond',
      'Robot Design Principles - Plan and design your own robot',
      'Line Following Robots - Build autonomous navigation systems',
      'Obstacle Avoidance - Create smart robots that navigate around objects',
    ],
    kits: [
      'Complete Robotics Starter Kit with all components',
      'Arduino Uno R3 Microcontroller Board',
      'Motor Driver Module (L298N) for motor control',
      'DC Geared Motors (4 pieces) with wheels',
      'Servo Motors (2 pieces) for precise movement',
      'Ultrasonic Sensor for distance measurement',
      'IR Sensors (3 pieces) for line following',
      'Robot Chassis with mounting hardware',
      'Battery Pack and USB Cable',
      'Jumper Wires and Breadboard',
      'Detailed Assembly Manual with diagrams',
    ],
  };

  const whatYouWillLearn = [
    { text: 'Basic robotics concepts and terminology', icon: Bot, color: 'text-orange-600', bgColor: 'bg-orange-50', cardBg: 'bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50' },
    { text: 'Understanding motors and how they work', icon: Cog, color: 'text-red-600', bgColor: 'bg-red-50', cardBg: 'bg-gradient-to-br from-red-50 via-rose-50 to-pink-50' },
    { text: 'Working with sensors (ultrasonic, IR, touch)', icon: Radio, color: 'text-green-600', bgColor: 'bg-green-50', cardBg: 'bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50' },
    { text: 'Introduction to microcontrollers (Arduino)', icon: Cpu, color: 'text-purple-600', bgColor: 'bg-purple-50', cardBg: 'bg-gradient-to-br from-purple-50 via-violet-50 to-fuchsia-50' },
    { text: 'Basic programming for robot control', icon: Code, color: 'text-blue-600', bgColor: 'bg-blue-50', cardBg: 'bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50' },
    { text: 'Building wheeled robots from scratch', icon: Wrench, color: 'text-cyan-600', bgColor: 'bg-cyan-50', cardBg: 'bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50' },
    { text: 'Creating autonomous robot behaviors', icon: Lightbulb, color: 'text-yellow-600', bgColor: 'bg-yellow-50', cardBg: 'bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50' },
    { text: 'Mechanical design principles', icon: GitBranch, color: 'text-pink-600', bgColor: 'bg-pink-50', cardBg: 'bg-gradient-to-br from-pink-50 via-rose-50 to-red-50' },
    { text: 'Troubleshooting and problem-solving', icon: Target, color: 'text-teal-600', bgColor: 'bg-teal-50', cardBg: 'bg-gradient-to-br from-teal-50 via-cyan-50 to-sky-50' },
    { text: 'Project planning and execution', icon: Rocket, color: 'text-indigo-600', bgColor: 'bg-indigo-50', cardBg: 'bg-gradient-to-br from-indigo-50 via-blue-50 to-sky-50' },
  ];

  const courseHighlights = [
    'Build 5+ fully functional robots',
    'Learn from experienced robotics engineer',
    'Complete robotics kit with Arduino',
    'Hands-on assembly and programming',
    'Certificate of completion',
    'Join robotics community and competitions',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-cyan-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 py-16 overflow-hidden">
        {/* Fun decorative elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hidden lg:block">
            <div className="absolute top-10 left-10 opacity-40">
              <FloatingRobot />
            </div>
            <div className="absolute top-20 right-20 opacity-50">
              <FloatingCar />
            </div>
            <div className="absolute bottom-10 left-1/4 opacity-40">
              <FloatingArduino />
            </div>
            <div className="absolute bottom-20 right-1/4 opacity-50">
              <FloatingCircuit />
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
                  <Badge className="bg-green-100 text-green-700 border-green-200 text-lg px-4 py-1">
                    {course.level}
                  </Badge>
                  <Badge className="bg-orange-500 text-white border-orange-600 text-lg px-4 py-1">
                    🔥 Popular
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
                    <p className="text-sm text-gray-600">Robot Projects</p>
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
              <div className="bg-gradient-to-r from-orange-50 to-pink-50 border-l-4 border-orange-400 rounded-lg p-4 mb-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      <strong className="text-orange-900">Age Flexibility:</strong> While this course is designed for {course.classGroup} class students, 
                      we welcome learners of all ages! If you believe your child is ready for this course or interested in the content, 
                      they are absolutely welcome to enroll regardless of their current grade level. Learning has no age limits! 🚀
                    </p>
                  </div>
                </div>
              </div>

              {/* Pricing */}
              <Card className="bg-gradient-to-br from-orange-50 to-pink-50 border-2 border-orange-200 mb-6">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      {/* <p className="text-sm text-gray-600 mb-1">Course Fee</p> */}
                      <div className="flex items-center space-x-3">
                        {/* <span className="text-3xl font-bold text-primary">₹{course.price}</span> */}
                      </div>
                    </div>
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      size="lg"
                      className="w-full bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white"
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
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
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
              Build, program, and control your own robots from scratch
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
                  <Card className={`${item.cardBg} hover:shadow-xl transition-all duration-300 h-full border-2 hover:border-orange-300`}>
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
      <section className="py-20 bg-gradient-to-b from-orange-50 to-white">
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
              Everything you need to succeed in your robotics learning journey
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
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-orange-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-3">
                      <div className="bg-gradient-to-br from-orange-100 to-pink-100 p-2 rounded-lg flex-shrink-0">
                        <Star className="w-5 h-5 text-orange-600 fill-orange-600" />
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
      <section className="py-20 bg-gradient-to-r from-orange-500 via-pink-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">
              Ready to Build Your First Robot?
            </h2>
            <p className="text-xl mb-8 text-orange-100">
              Join {course.students.toLocaleString()}+ students building amazing robots!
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
