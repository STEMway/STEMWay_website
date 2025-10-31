import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  CircuitBoard, 
  Bot, 
  Zap, 
  Cpu, 
  Wifi, 
  Plane,
  CheckCircle2,
  ArrowDown,
  Sparkles
} from 'lucide-react';
import { FloatingGear, FloatingStars, BouncingBalls, FloatingRobot, FloatingRocket, FloatingCircuit, FloatingLightbulb, FloatingLED, FloatingBattery, FloatingCar, FloatingMDFStructure, FloatingResistor, FloatingArduino } from './FunDecorations';

const journeySteps = [
  {
    id: 1,
    title: 'Basic Electronics Kit',
    subtitle: 'Start Your STEM Journey',
    description: 'Begin with the fundamentals of electronics. Learn about circuits, components, and the basics of electricity through hands-on experimentation.',
    image: 'https://images.unsplash.com/photo-1616837607791-aaa0dfad5733?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNpYyUyMGVsZWN0cm9uaWNzJTIwa2l0JTIwYnJlYWRib2FyZCUyMHJlc2lzdG9yc3xlbnwxfHx8fDE3NTk5MDgyNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: CircuitBoard,
    color: 'from-cyan-400 to-blue-500',
    bgColor: 'bg-cyan-50',
    learnings: [
      'Understanding basic electronic components',
      'Building simple circuits on breadboards',
      'Learning Ohm\'s Law and circuit diagrams',
      'LED control and basic sensors'
    ],
    level: 'Beginner',
    duration: '2-3 months'
  },
  {
    id: 2,
    title: 'Basic Robotics Kit',
    subtitle: 'Bring Your Creations to Life',
    description: 'Step into the world of robotics. Build your first robot and learn how to control motors, use sensors, and program basic movements.',
    image: 'https://images.unsplash.com/photo-1743495851178-56ace672e545?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmR1aW5vJTIwcm9ib3RpY3MlMjBraXQlMjBiZWdpbm5lcnxlbnwxfHx8fDE3NTk5MDgyNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: Bot,
    color: 'from-purple-400 to-pink-500',
    bgColor: 'bg-purple-50',
    learnings: [
      'Introduction to Arduino programming',
      'Motor control and servo operations',
      'Sensor integration (ultrasonic, IR)',
      'Building your first moving robot'
    ],
    level: 'Beginner',
    duration: '3-4 months'
  },
  {
    id: 3,
    title: 'Advanced Electronics Kit',
    subtitle: 'Master Complex Circuits',
    description: 'Dive deeper into electronics with advanced components, microcontrollers, and complex circuit designs. Create sophisticated electronic projects.',
    image: 'https://images.unsplash.com/photo-1651964178942-ccecb82a18be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZhbmNlZCUyMGVsZWN0cm9uaWNzJTIwY2lyY3VpdCUyMGJvYXJkfGVufDF8fHx8MTc1OTkwODI3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: Zap,
    color: 'from-orange-400 to-red-500',
    bgColor: 'bg-orange-50',
    learnings: [
      'Microcontroller programming (ESP32, STM32)',
      'PCB design and fabrication',
      'Advanced sensor integration',
      'Power management and optimization'
    ],
    level: 'Intermediate',
    duration: '4-6 months'
  },
  {
    id: 4,
    title: 'IoT & Smart Devices',
    subtitle: 'Connect to the Digital World',
    description: 'Learn to create Internet-connected devices. Build smart home automation, weather stations, and cloud-connected projects.',
    image: 'https://images.unsplash.com/photo-1753039495488-434a2fe53e41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJb1QlMjBzZW5zb3JzJTIwc21hcnQlMjBkZXZpY2VzfGVufDF8fHx8MTc1OTkwODI3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: Wifi,
    color: 'from-green-400 to-teal-500',
    bgColor: 'bg-green-50',
    learnings: [
      'WiFi and Bluetooth connectivity',
      'Cloud integration (AWS, Firebase)',
      'Mobile app development basics',
      'Real-time data monitoring and control'
    ],
    level: 'Intermediate',
    duration: '4-5 months'
  },
  {
    id: 5,
    title: 'Advanced Robotics',
    subtitle: 'Build Intelligent Systems',
    description: 'Create sophisticated autonomous robots with AI capabilities. Work with computer vision, machine learning, and advanced automation.',
    image: 'https://images.unsplash.com/photo-1641312874336-6279a832a3dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZhbmNlZCUyMHJvYm90aWNzJTIwYXJtJTIwYXV0b21hdGlvbnxlbnwxfHx8fDE3NTk5MDgyNzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: Cpu,
    color: 'from-blue-400 to-indigo-500',
    bgColor: 'bg-blue-50',
    learnings: [
      'Computer vision with OpenCV',
      'Machine learning integration',
      'Advanced path planning and navigation',
      'Multi-robot coordination'
    ],
    level: 'Advanced',
    duration: '6-8 months'
  },
  {
    id: 6,
    title: 'Drone Technology',
    subtitle: 'Take Flight with Innovation',
    description: 'Master aerial robotics. Build, program, and fly your own drones. Learn about flight controllers, GPS navigation, and autonomous flight.',
    image: 'https://images.unsplash.com/photo-1724406096705-f70c109e144d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcm9uZSUyMHF1YWRjb3B0ZXIlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1OTkwODI3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: Plane,
    color: 'from-pink-400 to-rose-500',
    bgColor: 'bg-pink-50',
    learnings: [
      'Drone assembly and calibration',
      'Flight controller programming',
      'GPS and telemetry systems',
      'Autonomous mission planning'
    ],
    level: 'Advanced',
    duration: '5-7 months'
  }
];

function TimelineItem({ step, index }: { step: typeof journeySteps[0], index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const isLeft = index % 2 === 0;

  const Icon = step.icon;

  return (
    <motion.div
      ref={ref}
      className={`relative flex items-center gap-8 mb-24 ${
        isLeft ? 'flex-row' : 'flex-row-reverse'
      }`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      {/* Content */}
      <div className={`flex-1 ${isLeft ? 'text-right' : 'text-left'}`}>
        <motion.div
          initial={{ x: isLeft ? 50 : -50, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : { x: isLeft ? 50 : -50, opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className={`${step.bgColor} border-2 hover:shadow-2xl transition-all duration-300`}>
            <CardContent className="p-8">
              <div className={`flex items-center gap-3 mb-4 ${isLeft ? 'justify-end' : 'justify-start'}`}>
                <Badge className="text-xs px-3 py-1">{step.level}</Badge>
                <Badge variant="outline" className="text-xs px-3 py-1">{step.duration}</Badge>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-primary font-semibold mb-4">{step.subtitle}</p>
              <p className="text-gray-600 mb-6">{step.description}</p>
              
              <div className={`space-y-2 ${isLeft ? 'items-end' : 'items-start'} flex flex-col`}>
                <h4 className="font-semibold text-gray-900 mb-2">What You'll Learn:</h4>
                {step.learnings.map((learning, idx) => (
                  <motion.div
                    key={idx}
                    className={`flex items-center gap-2 ${isLeft ? 'flex-row-reverse' : 'flex-row'}`}
                    initial={{ opacity: 0, x: isLeft ? 20 : -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? 20 : -20 }}
                    transition={{ duration: 0.4, delay: 0.5 + idx * 0.1 }}
                  >
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{learning}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Timeline Center - Icon */}
      <motion.div
        className="relative z-10"
        initial={{ scale: 0, rotate: -180 }}
        animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
        transition={{ duration: 0.6, delay: 0.4, type: "spring", stiffness: 200 }}
      >
        <motion.div
          className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-xl`}
          whileHover={{ 
            scale: 1.2, 
            rotate: 360,
            boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
          }}
          transition={{ duration: 0.6 }}
        >
          <Icon className="w-10 h-10 text-white" />
        </motion.div>
        
        {/* Step Number */}
        <motion.div
          className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-white rounded-full w-8 h-8 flex items-center justify-center border-2 border-gray-200 shadow-md"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.6 }}
        >
          <span className="font-bold text-gray-700 text-sm">{step.id}</span>
        </motion.div>
      </motion.div>

      {/* Image */}
      <div className="flex-1">
        <motion.div
          initial={{ x: isLeft ? -50 : 50, opacity: 0, rotateY: isLeft ? -15 : 15 }}
          animate={isInView ? { x: 0, opacity: 1, rotateY: 0 } : { x: isLeft ? -50 : 50, opacity: 0, rotateY: isLeft ? -15 : 15 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          whileHover={{ 
            y: -10,
            scale: 1.05,
            transition: { type: "spring", stiffness: 300, damping: 20 }
          }}
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            <ImageWithFallback
              src={step.image}
              alt={step.title}
              className="w-full h-72 object-cover"
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function JourneyPage() {
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-purple-50 to-white">
      {/* Hero Section */}
      <section ref={heroRef} className="relative bg-gradient-to-br from-cyan-50 via-purple-50 to-pink-50 py-20 overflow-hidden">
        {/* Fun animated background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-blue-400 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-400 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-400 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        {/* Floating stars effect */}
        <div className="absolute inset-0 pointer-events-none">
          <FloatingStars />
        </div>
        
        {/* Floating gears */}
        <motion.div 
          className="absolute top-20 left-10 opacity-30"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
          <FloatingGear size={80} color="#fbbf24" />
        </motion.div>
        <motion.div 
          className="absolute bottom-20 right-10 opacity-30"
          animate={{ rotate: -360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        >
          <FloatingGear size={60} color="#a78bfa" />
        </motion.div>
        
        {/* Sparkles */}
        <motion.div
          className="absolute top-40 right-1/4"
          animate={{
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatDelay: 2,
          }}
        >
          <Sparkles className="w-8 h-8 text-yellow-400" />
        </motion.div>
        <motion.div
          className="absolute bottom-40 left-1/4"
          animate={{
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: 1.5,
            repeatDelay: 2,
          }}
        >
          <Sparkles className="w-8 h-8 text-pink-400" />
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={isHeroInView ? { scale: 1 } : { scale: 0 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
              className="inline-block mb-6"
            >
              <Badge className="text-lg px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                Your Learning Journey
              </Badge>
            </motion.div>

            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Start from Basics,{' '}
              <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                Build Advanced Projects
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
              Follow our structured learning path designed to take you from a complete beginner 
              to an advanced robotics and electronics expert. Each step builds upon the previous, 
              ensuring a solid foundation for innovation.
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isHeroInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="flex justify-center"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown className="w-8 h-8 text-gray-400" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Fun decorative elements scattered throughout */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="hidden lg:block">
            <div className="absolute top-20 left-10 opacity-40">
              <FloatingLED />
            </div>
            <div className="absolute top-80 right-16 opacity-50">
              <FloatingBattery />
            </div>
            <div className="absolute top-[40rem] left-20 opacity-40">
              <FloatingResistor />
            </div>
            <div className="absolute top-[60rem] right-10 opacity-50">
              <FloatingCar />
            </div>
            <div className="absolute top-[80rem] left-16 opacity-40">
              <FloatingArduino />
            </div>
            <div className="absolute top-[100rem] right-20 opacity-50">
              <FloatingMDFStructure />
            </div>
            <div className="absolute top-[120rem] left-10 opacity-40">
              <FloatingCircuit />
            </div>
            <div className="absolute top-40 right-1/4 opacity-30">
              <FloatingGear size={50} color="#fb923c" />
            </div>
            <div className="absolute top-[70rem] left-1/4 opacity-30">
              <FloatingGear size={55} color="#22d3ee" />
            </div>
            <div className="absolute top-[110rem] right-1/3 opacity-30">
              <FloatingGear size={45} color="#a78bfa" />
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-200 via-purple-200 to-pink-200 transform -translate-x-1/2 hidden lg:block"></div>

          {/* Timeline Items */}
          <div className="space-y-0">
            {journeySteps.map((step, index) => (
              <TimelineItem key={step.id} step={step} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of students who have transformed their passion for technology 
              into real-world skills and projects.
            </p>
            <motion.button
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg shadow-xl"
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)" 
              }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Our Courses
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}