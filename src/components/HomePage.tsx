import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowRight, Users, Award, Globe, Lightbulb, Rocket, Zap, Play, BookOpen, Code, Wrench, Clock, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { FloatingRobot, FloatingGear, FloatingRocket, FloatingCircuit, FloatingLightbulb, AnimatedCloud, BouncingBalls, FloatingLED, FloatingBattery, FloatingCar, FloatingMDFStructure, FloatingResistor, FloatingArduino } from './FunDecorations';

interface HomePageProps {
  onNavigate: (page: string, data?: any) => void;
}

const starCourses = [
  {
    id: '1',
    title: 'From Zero to Circuit Hero',
    description: 'Learn the fundamentals of electronics by building and understanding basic circuits, components, and concepts like LEDs, series, and parallel connections.',
    // instructor: 'Mr. Kunal Sharma',
    duration: '7 days',
    level: 'Beginner' as const,
    image: 'https://github.com/STEMway/website/blob/main/1.png?raw=true',
    category: 'Electronics',
    rating: 4.8,
    students: 2340,
    lessons: 7,
    handsOnProjects: 5,
    isPopular: true,
  },
  {
    id: '2',
    title: 'Robotics Launchpad',
    description: 'Explore how robots work in real world, make your own small bot too',
    // instructor: 'Mr. Kritik Bhatia',
    duration: '7 days',
    level: 'Beginner' as const,
    image: 'https://github.com/STEMway/website/blob/main/2.png?raw=true',
    category: 'Engineering',
    rating: 4.7,
    students: 1890,
    lessons: 25,
    handsOnProjects: 5,
    isPopular: true,
  },
  {
    id: '3',
    title: 'Modern Day Python and ML',
    description: 'Learn python basic towards Machine Learning and Artificial Intelligence.',
    // instructor: 'Mr. Kunal Sharma',
    duration: '7 days',
    level: 'Beginner' as const,
    image: 'https://github.com/STEMway/website/blob/main/4.png?raw=true',
    category: 'Programming',
    rating: 4.9,
    students: 3120,
    lessons: 12,
    handsOnProjects: 8,
    isPopular: true,
  },
];

const stats = [
  { icon: Users, label: 'Students Taught', value: '50,000+', color: 'text-cyan-600' },
  { icon: Award, label: 'Awards Won', value: '25+', color: '', customColor: '#FFC067' },
  { icon: Globe, label: 'Countries Served', value: '40+', color: 'text-gray-600' },
  { icon: Rocket, label: 'Kits Sold', value: '100,000+', color: 'text-blue-600' },
];

const learningApproach = [
  {
    icon: Wrench,
    title: 'Build Real Projects',
    description: 'No theoretical exercises. Build working robots, circuits, and systems from day one.',
    color: 'bg-cyan-100 text-cyan-600',
  },
  {
    icon: Code,
    title: 'Code & Program',
    description: 'Learn programming by solving real problems and controlling real hardware.',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    icon: Users,
    title: 'Collaborate & Share',
    description: 'Work with peers, share projects, and learn from a global community.',
    color: 'bg-gray-100 text-gray-600',
  },
  {
    icon: Rocket,
    title: 'Launch Your Ideas',
    description: 'Turn your projects into products with our entrepreneurship program.',
    color: 'bg-blue-100 text-blue-600',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50 py-20 lg:py-32 overflow-hidden"
      >
        {/* Fun animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Floating decorations */}
          <div className="absolute top-20 left-10 opacity-70">
            <FloatingRobot />
          </div>
          <div className="absolute top-40 right-20 opacity-60">
            <FloatingRocket />
          </div>
          <div className="absolute bottom-32 left-1/4 opacity-50">
            <FloatingGear size={50} color="#fb923c" />
          </div>
          <div className="absolute top-1/3 right-1/3 opacity-40">
            <FloatingGear size={40} color="#7dd3fc" />
          </div>
          <div className="absolute bottom-20 right-10 opacity-60">
            <FloatingCircuit />
          </div>
          <div className="absolute top-10 left-1/2 opacity-50">
            <FloatingLightbulb />
          </div>
          
          {/* Animated clouds */}
          <AnimatedCloud delay={0} />
          <AnimatedCloud delay={7} />
          <AnimatedCloud delay={14} />
          
          {/* Colorful geometric shapes */}
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-20 right-1/4 w-16 h-16 border-4 border-pink-300 rounded-lg opacity-30"
          />
          <motion.div
            animate={{ 
              rotate: -360,
              y: [0, -20, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-40 left-20 w-12 h-12 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full opacity-40"
          />
          <motion.div
            animate={{ 
              rotate: [0, 180, 360],
              x: [0, 30, 0],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-2/3 right-40 w-20 h-20"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <polygon points="50,10 90,90 10,90" fill="#34d399" opacity="0.3" />
            </svg>
          </motion.div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight"
              >
                Learn STEM Through 
                <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent"> Hands-On Building</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-lg lg:text-xl text-gray-600 mt-6 leading-relaxed text-justify"
              >
                STEMway revolutionizes STEM education through immersive, hands-on experiences. 
                Build real robots, program actual circuits, and launch your own tech ventures 
                with our comprehensive courses and kits.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 mt-8"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg" 
                    className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white transition-all duration-200"
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.fontWeight = 'bold';
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.fontWeight = 'normal';
                    }}
                    onClick={() => onNavigate('courses')}
                  >
                    <BookOpen className="w-5 h-5" />
                    <span>Start Learning</span>
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="flex items-center space-x-2 border-2 hover:bg-gray-50"
                    onClick={() => onNavigate('products')}
                  >
                    <Play className="w-5 h-5" />
                    <span>Watch Demo</span>
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <ImageWithFallback
                  src="https://github.com/STEMway/website/blob/main/office_img1.jpg.png?raw=true"
                  alt="Indian Students STEM Learning Workshop"
                  className="rounded-2xl shadow-2xl w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-2xl" />
              </motion.div>
              
              {/* Floating elements */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
                whileHover={{ scale: 1.05 }}
                className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border-2 border-blue-100"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Hands-On First</p>
                    <p className="text-sm text-gray-600">Build. Code. Create.</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                whileHover={{ scale: 1.05 }}
                className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-lg border-2 border-gray-100"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-cyan-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Break and Create</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* STEM Focus Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Our Focus Areas
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              STEMway specializes in three core areas that drive innovation and technological advancement. 
              Our comprehensive approach ensures students master the fundamentals while building real-world skills.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="text-center"
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200">
                <CardContent className="p-8">
                  <motion.div 
                    className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <BookOpen className="w-10 h-10" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">STEM Education</h3>
                  <p className="text-gray-600 leading-relaxed ">
                    Comprehensive Science, Technology, Engineering, and Mathematics programs that 
                    integrate theoretical knowledge with practical application. From basic concepts 
                    to advanced research projects.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="text-center"
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-orange-200">
                <CardContent className="p-8">
                  <motion.div 
                    className="w-20 h-20 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-6"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Zap className="w-10 h-10" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Electronics</h3>
                  <p className="text-gray-600 leading-relaxed">
                    From basic circuits to advanced microcontroller programming. Learn about 
                    sensors, actuators, IoT devices, and embedded systems through hands-on 
                    projects and real-world applications.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="text-center"
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-cyan-200">
                <CardContent className="p-8">
                  <motion.div 
                    className="w-20 h-20 bg-cyan-100 text-cyan-600 rounded-full flex items-center justify-center mx-auto mb-6"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Rocket className="w-10 h-10" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Robotics</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Design, build, and program intelligent robots. Master mechanical design, 
                    control systems, artificial intelligence, and autonomous navigation through 
                    progressive robotics challenges.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Learning Approach Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        {/* Fun decorative elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hidden lg:block">
            <div className="absolute top-10 left-10 opacity-40">
              <FloatingCar />
            </div>
            <div className="absolute top-20 right-20 opacity-50">
              <FloatingArduino />
            </div>
            <div className="absolute bottom-20 left-1/4 opacity-40">
              <FloatingResistor />
            </div>
            <div className="absolute bottom-10 right-1/3 opacity-50">
              <FloatingMDFStructure />
            </div>
            <div className="absolute top-1/2 left-10 opacity-30">
              <FloatingGear size={60} color="#a78bfa" />
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Hands-On Learning Approach
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We believe in learning by doing. Every course and kit is designed to get you 
              building, coding, and creating from day one.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {learningApproach.map((approach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="h-full"
              >
                <Card className="text-center h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-cyan-200">
                  <CardContent className="p-6 h-full flex flex-col">
                    <motion.div 
                      className={`w-16 h-16 ${approach.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <approach.icon className="w-8 h-8" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{approach.title}</h3>
                    <p className="text-gray-600 flex-1">{approach.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Star Courses Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Fun decorative elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hidden lg:block">
            <div className="absolute top-32 right-10 opacity-50">
              <FloatingLED />
            </div>
            <div className="absolute bottom-40 left-16 opacity-40">
              <FloatingBattery />
            </div>
            <div className="absolute top-20 left-1/3 opacity-30">
              <FloatingGear size={45} color="#34d399" />
            </div>
            <div className="absolute bottom-20 right-1/4 opacity-40">
              <FloatingCircuit />
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Star Courses of STEMway
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our most popular hands-on courses designed to inspire young minds 
              and build real-world technical skills.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {starCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
              >
                <Card className="overflow-hidden h-full flex flex-col hover:shadow-xl transition-all duration-300 group border-2 hover:border-primary/20 cursor-pointer"
                  onClick={() => onNavigate(`course-${course.id}`)}
                >
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={course.image}
                      alt={course.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                      {course.isPopular && (
                        <Badge className="bg-orange-500 text-white border-orange-600">
                          🔥 Popular
                        </Badge>
                      )}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="flex items-center justify-between text-white text-sm">
                        <div className="flex items-center space-x-1">
                          <BookOpen className="w-4 h-4" />
                          <span>{course.lessons} lessons</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{course.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-3">
                      <Badge variant="secondary" className="text-xs">
                        {course.category}
                      </Badge>
                      <div className="flex items-center space-x-1 text-sm text-gray-600">
                        <Users className="w-3 h-3" />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {course.title}
                    </h3>
                    {/* <p className="text-sm text-gray-600 mb-2">by {course.instructor}</p> */}
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3 flex-1">
                      {course.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600 pt-4 border-t">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Zap className="w-4 h-4" />
                        <span>{course.handsOnProjects} projects</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => onNavigate('courses')}
                className="flex items-center space-x-2 border-2 hover:bg-cyan-50 hover:border-cyan-300"
              >
                <span>Explore All Courses</span>
                <ArrowRight className="w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Why Choose STEMWay?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Zap className="w-4 h-4 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Hands-On Learning</h3>
                    <p className="text-gray-600">
                      Our kits are designed for active learning through building, coding, and experimenting.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Users className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Expert Support</h3>
                    <p className="text-gray-600">
                      Access to online tutorials, community forums, and expert guidance throughout your journey.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Award className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Quality Guaranteed</h3>
                    <p className="text-gray-600">
                      All our kits are tested by educators and meet the highest quality standards.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <ImageWithFallback
                src="https://github.com/STEMway/website/blob/main/stemway_explorer.png?raw=true"
                alt="Indian Children Learning Programming"
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 bg-gradient-to-r from-cyan-500 via-blue-600 to-orange-500 text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-repeat bg-center" style={{
            backgroundImage: `url("data:image/svg+xml,${encodeURIComponent('<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="#ffffff" fill-opacity="0.1"><circle cx="30" cy="30" r="2"/></g></g></svg>')}")`
          }}></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-4xl font-bold mb-6"
          >
            Ready to Start Building Your Future?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl mb-8 text-cyan-100"
          >
            Join thousands of students and educators who are already building the future with STEMway's 
            hands-on courses and cutting-edge kits.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg" 
                className="text-white border-0"
                style={{ backgroundColor: '#FFC067' }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.backgroundColor = '#FFB347';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.backgroundColor = '#FFC067';
                }}
                onClick={() => onNavigate('courses')}
              >
                <BookOpen className="w-5 h-5 mr-2" />
                <span>Start Learning</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => onNavigate('contact')}
                className="border-white hover:bg-white hover:text-cyan-700"
                style={{ color: '#FFC067' }}
              >
                Get in Touch
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}