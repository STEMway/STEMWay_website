import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Target, Eye, Heart, Users, Lightbulb, Globe } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';
import { FloatingRobot, FloatingGear, FloatingLED, FloatingBattery, FloatingCar, FloatingArduino, FloatingResistor, FloatingMDFStructure, FloatingCircuit, FloatingLightbulb } from './FunDecorations';

const team = [
  {
    name: 'Mr. Kunal Sharma',
    role: 'Co-Founder',
    bio: 'Bachelors in CS with speacialization in AI. Graduated in 2024.',
    expertise: ['Electronics', 'IoT', 'Programming'],
    image: 'https://github.com/STEMway/website/blob/main/kunal.jpg?raw=true',
  },
  {
    name: 'Mr. Kritik Bhatia',
    role: 'Co-Founder',
    bio: 'Bachelors in EC, experience in Robotics.',
    expertise: ['Robotics', 'AI', 'Education'],
    image: 'https://github.com/STEMway/website/blob/main/kritik.png?raw=true',
  },
];

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We constantly push boundaries to create cutting-edge educational experiences.',
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    icon: Users,
    title: 'Accessibility',
    description: 'Making quality STEM education accessible to learners of all backgrounds.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Our love for STEM education drives everything we do.',
    color: 'bg-red-100 text-red-600',
  },
  {
    icon: Globe,
    title: 'Impact',
    description: 'Creating positive change in education systems worldwide.',
    color: 'bg-green-100 text-green-600',
  },
];

export function AboutPage() {
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);
  const [hoveredTeamMember, setHoveredTeamMember] = useState<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Store the mouse position for the specific card
    const element = e.currentTarget;
    element.style.setProperty('--mouse-x', `${x * 0.1}px`);
    element.style.setProperty('--mouse-y', `${y * 0.1}px`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cyan-50 to-blue-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              About STEMWay
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Founded in 2025, STEMway has been at the forefront of revolutionizing 
              STEM education through innovative, hands-on learning experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-gray-600 text-justify">
                <p>
                  STEMWay started out as two curious kids
                  (yep, that’s us — Kunal Sharma & Kritik Bhatia) who just couldn’t stop
                  tinkering with wires, motors, and random “jugaad” setups. We didn’t
                  have fancy kits back then — just a bunch of components, some broken
                  toys, and a lot of imagination. What started as chaos soon turned
                  into creation… and that’s how STEMWay was born.

                </p>
                <p>
                  Our goal? Simple — make STEM learning actually fun. Not boring theory,
                  not rote stuff, but hands-on, messy, trial-and-error learning that
                  sparks real curiosity. We’re here to make you fall in love with circuits,
                  sensors, and code — one spark (and maybe one burnt resistor 😅) at a time.


                  We like to call it "<b>Reversing Innovative Education” — because instead of
                  handing you readymade answers, we take you back to the roots. We want you
                  to break things, rebuild them, understand how they work, and make something
                  even cooler out of it. You’re not just assembling kits — you’re creating innovation from scratch</b>".


                </p>
                <p>
                 At STEMWay, we live by one core belief: <b>learning happens by doing</b> — build,
                 test, fail, repeat. Forget separating Robotics, Electronics, and STEM — we’ve
                 mashed them into one crazy, powerful idea we call <b>RE-STEM</b>. It’s all connected,
                 and when you start seeing the links, tech becomes magic.
                 We don’t just sell kits. We build an entire ecosystem — a playground for thinkers,
                 makers, and dreamers. We’ll hand you the tools, the know-how, and the spark — the
                 rest is pure you. Because honestly, that “junk” on your table? That’s treasure waiting to be engineered
                 Whether it’s through schools, direct learners, or community collaborations — we’re all about making
                 future-ready skills accessible for everyone. AI, automation, robotics — the future’s already here,
                 and we’re making sure you’re ready to build it.
                 At the end of the day, we’re not just teaching STEM — <b>we’re raising a generation of fearless
                 creators who’ll build, break, and rebuild the world around them.</b>


                </p>
                <p>STEMWay is proudly an associated company of <b>Topsun Learnovative Pvt. Ltd.</b>—a
                  powerhouse that has been a trusted name in the B2B and Government research
                  space for over two decades. Topsun doesn't just build kits; they are a
                  research-based organization that has spent 20 years taking on complex government
                  projects and providing tech supply solutions. This deep R&D experience, along
                  with their collaboration on impactful CSR initiatives, directly empowers STEMWay
                  to deliver truly innovative solutions in Robotics, Electronics, and hands-on STEM
                  learning. This association ensures the solutions we bring you are rooted
                  in real-world technical expertise.
                  </p>
              </div>
            </div>
            <div>
              <ImageWithFallback
                src="https://github.com/STEMway/website/blob/main/kings_mall.jpg?raw=true"
                alt="Indian Students Science Laboratory"
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="p-8">
              <CardContent className="p-0">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Target className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-justify">
                  Our mission is to revolutionize education by reversing the traditional learning model.
                  Through a focus on experiential learning and hands-on activities, we provide future-ready
                  courses in Robotics, Electronics, and STEM that prepare students not just for academic
                  success, but for real-world innovation. We are committed to fostering curiosity, creativity,
                  and critical thinking in every student, transforming them from passive learners into active creators
                </p>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="p-0">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Eye className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-justify">
                  Our mission isn't just to be the leading force in RE-STEM education; it's
                  to empower a generation of young innovators to build, create, and solve
                  tomorrow's challenges. We focus on inculcating foundational academic
                  concepts—like complex logic, system design, and real-world physics—that often
                  aren't explicitly taught in the curriculum but are the bedrock of true innovation.
                  We provide this entire tech ecosystem and resource pipeline with the specific
                  vision of reaching every corner of India, ensuring that students everywhere can
                  finally have the tools to give tangible life to their boldest ideas. 🚀
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Fun decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="hidden lg:block">
            <div className="absolute top-20 left-10 opacity-40">
              <FloatingLED />
            </div>
            <div className="absolute top-10 right-20 opacity-50">
              <FloatingBattery />
            </div>
            <div className="absolute bottom-20 left-20 opacity-40">
              <FloatingResistor />
            </div>
            <div className="absolute bottom-10 right-10 opacity-50">
              <FloatingGear size={55} color="#22d3ee" />
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and shape how we approach 
              education, innovation, and community building.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="text-center p-6"
                onMouseMove={(e: any) => handleMouseMove(e, index)}
                onMouseEnter={() => setHoveredValue(index)}
                onMouseLeave={() => setHoveredValue(null)}
                whileHover={{
                  scale: 1.05,
                  rotate: hoveredValue === index ? 1 : 0,
                }}
                animate={{
                  x: hoveredValue === index ? 'var(--mouse-x, 0px)' : 0,
                  y: hoveredValue === index ? 'var(--mouse-y, 0px)' : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 150,
                  damping: 15,
                  mass: 0.1
                }}
                style={{
                  '--mouse-x': '0px',
                  '--mouse-y': '0px',
                } as React.CSSProperties}
              >
                <Card className="h-full shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6">
                    <motion.div 
                      className={`w-16 h-16 ${value.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <value.icon className="w-8 h-8" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        {/* Fun decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="hidden lg:block">
            <div className="absolute top-10 left-16 opacity-40">
              <FloatingArduino />
            </div>
            <div className="absolute top-40 right-10 opacity-50">
              <FloatingCar />
            </div>
            <div className="absolute bottom-32 left-10 opacity-40">
              <FloatingMDFStructure />
            </div>
            <div className="absolute bottom-10 right-20 opacity-50">
              <FloatingCircuit />
            </div>
            <div className="absolute top-1/2 left-1/3 opacity-30">
              <FloatingGear size={45} color="#a78bfa" />
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Creators
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our diverse team of educators, engineers, and innovators is passionate 
              about transforming STEM education.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="text-center"
                onMouseEnter={() => setHoveredTeamMember(index)}
                onMouseLeave={() => setHoveredTeamMember(null)}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <motion.div 
                      className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden shadow-lg"
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      <ImageWithFallback
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-primary font-medium mb-3">{member.role}</p>
                    <p className="text-gray-600 mb-4">{member.bio}</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {member.expertise.map((skill, skillIndex) => (
                        <motion.div
                          key={skillIndex}
                          whileHover={{ 
                            scale: 1.1,
                            backgroundColor: "#2563eb",
                            color: "#ffffff"
                          }}
                          transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                          <Badge 
                            variant="secondary"
                            className={`cursor-pointer transition-all duration-200 ${
                              hoveredTeamMember === index 
                                ? 'bg-blue-100 text-blue-700 shadow-md' 
                                : ''
                            }`}
                          >
                            {skill}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Numbers */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-blue-100">
              Numbers that reflect our commitment to transforming STEM and Robotronics education
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">7</div>
              <div className="text-blue-100">Years of Innovation</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">9k+</div>
              <div className="text-blue-100">Students Reached</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">50+</div>
              <div className="text-blue-100">Atal Tinkering Labs Managed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">100+</div>
              <div className="text-blue-100">Projects Developed</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}