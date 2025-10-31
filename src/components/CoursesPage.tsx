import { useState } from 'react';
import { CourseCard } from './CourseCard';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { Search, Filter, Sparkles, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { FloatingGear, FloatingLightbulb, BouncingBalls, FloatingRobot, FloatingLED, FloatingBattery, FloatingCar, FloatingArduino, FloatingResistor, FloatingMDFStructure, FloatingCircuit } from './FunDecorations';

const allCourses = [
  // 6-8th Class Courses
  {
    id: '1',
    title: 'From Zero to Circuit Hero',
    description: 'Learn the fundamentals of electronics by building and understanding basic circuits, components, and concepts like LEDs, series, and parallel connections.',
    // instructor: 'Mr. Kunal Sharma',
    duration: '7 days',
    level: 'Beginner' as const,
    price: 3999,
    originalPrice: 4999,
    image: 'https://github.com/STEMway/website/blob/main/1.png?raw=true',
    category: 'Electronics',
    rating: 4.8,
    students: 2340,
    lessons: 7,
    handsOnProjects: 5,
    classGroup: '8-11 years',
    isPopular: true,
    isFeatured: true,
  },
  {
    id: '2',
    title: 'Robotics Launchpad',
    description: 'Explore how robots work in real world, make your own small bot too.',
    // instructor: 'Mr. Kritik Bhatia',
    duration: '7 days',
    level: 'Beginner' as const,
    price: 4499,
    image: 'https://github.com/STEMway/website/blob/main/2.png?raw=true',
    category: 'Robotics',
    rating: 4.7,
    students: 1890,
    lessons: 7,
    handsOnProjects: 5,
    classGroup: '8-11 years',
    isFeatured: true,
  },
  {
    id: '3',
    title: 'Modern Day Python and ML',
    description: 'Learn python basic towards Machine Learning and Artificial Intelligence.',
    // instructor: 'Mr. Kunal Sharma',
    duration: '7 days',
    level: 'Beginner' as const,
    price: 5999,
    image: 'https://github.com/STEMway/website/blob/main/4.png?raw=true',
    category: 'Programming',
    rating: 4.9,
    students: 3120,
    lessons: 12,
    handsOnProjects: 8,
    classGroup: '8-11 years',
    isPopular: true,
  },
  {
    id: '4',
    title: 'BYOD (Build your own Drone)',
    description: 'Build and design your own Drone',
    // instructor: 'Mr. Kritik Bhatia',
    duration: '7 days',
    level: 'Intermediate' as const,
    price: 6999,
    image: 'https://github.com/STEMway/website/blob/main/3.png?raw=true',
    category: 'Drone',
    rating: 4.6,
    students: 1560,
    lessons: 7,
    handsOnProjects: 5,
    classGroup: '12-15 years',
    isPopular: true,
  },
  {
    id: '5',
    title: 'STEM : Reson behind Science',
    description: 'Understand how science and maths actualy works ?',
    // instructor: 'Dr. Neha Gupta',
    duration: '7 days',
    level: 'Intermediate' as const,
    price: 4999,
    image: 'https://github.com/STEMway/website/blob/main/3.png?raw=true',
    category: 'STEM',
    rating: 4.5,
    students: 1240,
    lessons: 7,
    handsOnProjects: 10,
    classGroup: '8-11 years',
  },
  {
    id: '6',
    title: 'STEM + Robotronics',
    description: 'Learn how STEM is the basis of Robotics and Electronics.',
    // instructor: 'Prof. Rajesh Mehta',
    duration: '7 days',
    level: 'Intermediate' as const,
    price: 5499,
    image: 'https://github.com/STEMway/website/blob/main/4.png?raw=true',
    category: 'Science',
    rating: 4.7,
    students: 1780,
    lessons: 7,
    handsOnProjects: 8,
    classGroup: '12-15 years',
  },

  // // 9-12th Class Courses
  // {
  //   id: '7',
  //   title: 'Advanced Arduino Programming',
  //   description: 'Master Arduino programming with complex sensors, communication protocols, and IoT applications.',
  //   instructor: 'Dr. Vikram Agarwal',
  //   duration: '16 weeks',
  //   level: 'Advanced' as const,
  //   price: 9999,
  //   originalPrice: 12999,
  //   image: 'https://github.com/STEMway/website/blob/main/2.png?raw=true',
  //   category: 'Electronics',
  //   rating: 4.9,
  //   students: 2890,
  //   lessons: 40,
  //   handsOnProjects: 28,
  //   classGroup: '9-12th',
  //   isPopular: true,
  //   isFeatured: true,
  // },
  // {
  //   id: '8',
  //   title: 'Artificial Intelligence & Machine Learning',
  //   description: 'Introduction to AI/ML concepts with hands-on projects using Python and neural networks.',
  //   instructor: 'Ms. Deepika Jain',
  //   duration: '20 weeks',
  //   level: 'Advanced' as const,
  //   price: 14999,
  //   image: 'https://github.com/STEMway/website/blob/main/4.png?raw=true',
  //   category: 'AI/ML',
  //   rating: 4.8,
  //   students: 1950,
  //   lessons: 50,
  //   handsOnProjects: 35,
  //   classGroup: '9-12th',
  //   isFeatured: true,
  // },
  // {
  //   id: '9',
  //   title: 'Advanced Robotics & Autonomous Systems',
  //   description: 'Build sophisticated robots with computer vision, path planning, and autonomous navigation.',
  //   instructor: 'Prof. Suresh Kumar',
  //   duration: '18 weeks',
  //   level: 'Advanced' as const,
  //   price: 12999,
  //   image: 'https://github.com/STEMway/website/blob/main/2.png?raw=true',
  //   category: 'Robotics',
  //   rating: 4.7,
  //   students: 1650,
  //   lessons: 45,
  //   handsOnProjects: 30,
  //   classGroup: '9-12th',
  // },
  // {
  //   id: '10',
  //   title: 'Web Development & IoT Integration',
  //   description: 'Create web applications that control IoT devices and learn full-stack development.',
  //   instructor: 'Mr. Arjun Reddy',
  //   duration: '16 weeks',
  //   level: 'Advanced' as const,
  //   price: 11999,
  //   image: 'https://github.com/STEMway/website/blob/main/2.png?raw=true',
  //   category: 'Programming',
  //   rating: 4.6,
  //   students: 2140,
  //   lessons: 40,
  //   handsOnProjects: 25,
  //   classGroup: '9-12th',
  // },
  // {
  //   id: '11',
  //   title: 'Embedded Systems Design',
  //   description: 'Learn to design and develop embedded systems for real-world applications and industries.',
  //   instructor: 'Dr. Rohit Shah',
  //   duration: '18 weeks',
  //   level: 'Advanced' as const,
  //   price: 13999,
  //   image: 'https://github.com/STEMway/website/blob/main/1.png?raw=true',
  //   category: 'Electronics',
  //   rating: 4.8,
  //   students: 1420,
  //   lessons: 45,
  //   handsOnProjects: 32,
  //   classGroup: '9-12th',
  // },
  // {
  //   id: '12',
  //   title: 'Entrepreneurship in Technology',
  //   description: 'Learn to turn your technical skills into successful tech ventures and startups.',
  //   instructor: 'Ms. Kavya Bansal',
  //   duration: '12 weeks',
  //   level: 'Intermediate' as const,
  //   price: 8999,
  //   image: 'https://github.com/STEMway/website/blob/main/1.png?raw=true',
  //   category: 'Business',
  //   rating: 4.7,
  //   students: 1890,
  //   lessons: 30,
  //   handsOnProjects: 18,
  //   classGroup: '9-12th',
  // },
];

const categories = ['All', 'Electronics', 'Engineering', 'Programming', 'Robotics', 'STEM', 'Science', 'AI/ML', 'Drone'];
const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const classGroups = ['All', '8-11 years', '12-15 years'];

interface CoursesPageProps {
  onNavigate?: (page: string, data?: any) => void;
}

export function CoursesPage({ onNavigate }: CoursesPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedClassGroup, setSelectedClassGroup] = useState('All');
  const [sortBy, setSortBy] = useState('title');

  const filteredCourses = allCourses
    .filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
      const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;
      const matchesClassGroup = selectedClassGroup === 'All' || course.classGroup === selectedClassGroup;
      
      return matchesSearch && matchesCategory && matchesLevel && matchesClassGroup;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'students':
          return b.students - a.students;
        case 'title':
        default:
          return a.title.localeCompare(b.title);
      }
    });

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-purple-50">
      {/* Header with Fun Elements */}
      <section className="relative bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 py-16 overflow-hidden">
        {/* Floating decorations */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-10 left-10 opacity-40">
            <FloatingLightbulb />
          </div>
          <div className="absolute bottom-10 right-10 opacity-40">
            <FloatingGear size={70} color="#fb923c" />
          </div>
          <motion.div
            className="absolute top-20 right-1/4"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Star className="w-12 h-12 text-yellow-400 opacity-30" fill="currentColor" />
          </motion.div>
          <motion.div
            className="absolute bottom-20 left-1/4"
            animate={{
              y: [0, -15, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Sparkles className="w-10 h-10 text-pink-400 opacity-40" />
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
              <Sparkles className="w-6 h-6 text-yellow-500" />
              <Badge className="text-lg px-6 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
                Fun & Engaging Courses
              </Badge>
              <Sparkles className="w-6 h-6 text-yellow-500" />
            </motion.div>
            
            <motion.h1 
              className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Our{' '}
              <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                Exciting
              </span>{' '}
              STEM Courses
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-600 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Class-appropriate courses designed to nurture curiosity and build technical skills 
              from middle school through high school. 🚀
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Class Group Quick Filter */}
      <section className="bg-gradient-to-r from-blue-50 to-cyan-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose by Age Group</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {classGroups.map(classGroup => (
                <Button
                  key={classGroup}
                  variant={selectedClassGroup === classGroup ? "default" : "outline"}
                  onClick={() => setSelectedClassGroup(classGroup)}
                  className={`${selectedClassGroup === classGroup 
                    ? 'bg-primary text-white' 
                    : 'border-2 hover:bg-primary/10'
                  }`}
                >
                  {classGroup === 'All' ? 'All Classes' : `${classGroup}`}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4 items-center">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Filter:</span>
              </div>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  {levels.map(level => (
                    <SelectItem key={level} value={level}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="title">Title A-Z</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="students">Most Popular</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Active Filters */}
          <div className="flex flex-wrap gap-2 mt-4">
            {selectedCategory !== 'All' && (
              <Badge 
                variant="secondary" 
                className="cursor-pointer"
                onClick={() => setSelectedCategory('All')}
              >
                {selectedCategory} ✕
              </Badge>
            )}
            {selectedLevel !== 'All' && (
              <Badge 
                variant="secondary" 
                className="cursor-pointer"
                onClick={() => setSelectedLevel('All')}
              >
                {selectedLevel} ✕
              </Badge>
            )}
            {selectedClassGroup !== 'All' && (
              <Badge 
                variant="secondary" 
                className="cursor-pointer"
                onClick={() => setSelectedClassGroup('All')}
              >
                {selectedClassGroup} Class ✕
              </Badge>
            )}
            {searchTerm && (
              <Badge 
                variant="secondary" 
                className="cursor-pointer"
                onClick={() => setSearchTerm('')}
              >
                "{searchTerm}" ✕
              </Badge>
            )}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-12 relative overflow-hidden">
        {/* Fun decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="hidden lg:block">
            <div className="absolute top-10 left-10 opacity-40">
              <FloatingRobot />
            </div>
            <div className="absolute top-40 right-20 opacity-50">
              <FloatingArduino />
            </div>
            <div className="absolute bottom-40 left-20 opacity-40">
              <FloatingCar />
            </div>
            <div className="absolute bottom-20 right-16 opacity-50">
              <FloatingMDFStructure />
            </div>
            <div className="absolute top-1/3 left-1/4 opacity-30">
              <FloatingGear size={50} color="#fb923c" />
            </div>
            <div className="absolute top-2/3 right-1/4 opacity-30">
              <FloatingCircuit />
            </div>
            <div className="absolute top-1/2 right-10 opacity-40">
              <FloatingLED />
            </div>
            <div className="absolute bottom-1/3 left-10 opacity-40">
              <FloatingBattery />
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {filteredCourses.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">No courses found</h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search criteria or clear the filters.
              </p>
              <Button 
                variant="outline"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                  setSelectedLevel('All');
                  setSelectedClassGroup('All');
                }}
              >
                Clear All Filters
              </Button>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-8">
                <p className="text-gray-600">
                  Showing {filteredCourses.length} of {allCourses.length} courses
                  {selectedClassGroup !== 'All' && ` for ${selectedClassGroup} class`}
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCourses.map((course, index) => (
                  <CourseCard 
                    key={course.id} 
                    course={course}
                    index={index}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}