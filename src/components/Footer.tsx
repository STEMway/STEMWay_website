import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram,
  Youtube,
  ArrowRight
} from 'lucide-react';
import stemwayLogo from 'figma:asset/a45a14268199ddd0a6ca1af6c4fa29419fd09e7d.png';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: 'home' },
    { name: 'About Us', href: 'about' },
    { name: 'Learning Path', href: 'journey' },
    { name: 'Contact', href: 'contact' },
  ];

  const learningLevels = [
    'Basic Electronics',
    'Basic Robotics', 
    'IoT & Smart Devices',
    'Advanced Electronics',
    'Advanced Robotics',
    'Drone Technology',
  ];

  const supportLinks = [
    { name: 'Help Center', href: 'contact' },
    { name: 'Tutorials', href: 'courses' },
    { name: 'Community Forum', href: 'contact' },
    { name: 'Shipping Info', href: 'shipping' },
    { name: 'Returns & Refunds', href: 'refund' },
    { name: 'Warranty', href: 'terms' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/stemway.in/', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-primary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
              <p className="text-blue-100">
                Get the latest news about new products, educational resources, and STEM trends.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <motion.div
                whileFocus={{ scale: 1.02 }}
                className="flex-1"
              >
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-white text-gray-900 flex-1"
                />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, x: 2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button variant="secondary" className="flex items-center space-x-2">
                  <span>Subscribe</span>
                  <motion.div
                    whileHover={{ x: 3 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <motion.div 
                className="flex items-center space-x-3 mb-6"
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div 
                  className="w-16 h-16 rounded-xl shadow-lg overflow-hidden"
                  whileHover={{ scale: 1.1, rotate: [0, 2, -2, 0] }}
                  transition={{ duration: 0.6 }}
                >
                  <img 
                    src={stemwayLogo} 
                    alt="STEMway Logo" 
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                    STEMway
                  </span>
                  <span className="text-xs text-gray-400 font-medium tracking-wide">
                    Reversing Innovative Learning
                  </span>
                </div>
              </motion.div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Empowering the next generation of STEM innovators through hands-on learning 
                experiences that inspire creativity and accelerate education.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-300">support@stemway.in</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-300">+91 9810239051 | 9818221626</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-300">2nd Floor, Topsun Learnovative, Kings Mall, Rohini</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li 
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.button
                      onClick={() => onNavigate(link.href)}
                      className="text-gray-300 hover:text-white transition-colors"
                      whileHover={{ x: 4, color: "#ffffff" }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {link.name}
                    </motion.button>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Learning Levels */}
            <div>
              <h4 className="font-semibold mb-6">Learning Levels</h4>
              <ul className="space-y-3">
                {learningLevels.map((level, index) => (
                  <motion.li 
                    key={level}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.button
                      onClick={() => onNavigate('journey')}
                      className="text-gray-300 hover:text-white transition-colors"
                      whileHover={{ x: 4, color: "#ffffff" }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {level}
                    </motion.button>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold mb-6">Support</h4>
              <ul className="space-y-3">
                {supportLinks.map((link, index) => (
                  <motion.li 
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.button
                      onClick={() => onNavigate(link.href)}
                      className="text-gray-300 hover:text-white transition-colors"
                      whileHover={{ x: 4, color: "#ffffff" }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {link.name}
                    </motion.button>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-gray-700" />

      {/* Bottom Footer */}
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              © {currentYear} STEMway. All rights reserved.
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-400 text-sm">Follow us:</span>
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={social.label}
                  whileHover={{ 
                    y: -3, 
                    scale: 1.2,
                    color: "#ffffff"
                  }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    delay: index * 0.1,
                    type: "spring", 
                    stiffness: 400, 
                    damping: 10 
                  }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex items-center space-x-6 text-sm">
              <motion.button
                onClick={() => onNavigate('privacy')}
                className="text-gray-400 hover:text-white transition-colors"
                whileHover={{ y: -2 }}
              >
                Privacy Policy
              </motion.button>
              <motion.button
                onClick={() => onNavigate('terms')}
                className="text-gray-400 hover:text-white transition-colors"
                whileHover={{ y: -2 }}
              >
                Terms of Service
              </motion.button>
              <motion.button
                onClick={() => onNavigate('refund')}
                className="text-gray-400 hover:text-white transition-colors"
                whileHover={{ y: -2 }}
              >
                Refund Policy
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}