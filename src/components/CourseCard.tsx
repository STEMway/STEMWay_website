import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Calendar, Clock, Users, Star, BookOpen, Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    description: string;
    instructor: string;
    duration: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    price: number;
    originalPrice?: number;
    image: string;
    category: string;
    rating: number;
    students: number;
    lessons: number;
    handsOnProjects: number;
    classGroup: string;
    isPopular?: boolean;
    isFeatured?: boolean;
  };
  index?: number;
  onNavigate?: (page: string, data?: any) => void;
}

export function CourseCard({ course, index = 0, onNavigate }: CourseCardProps) {
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Intermediate':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Advanced':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const discount = course.originalPrice ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100) : 0;

  const handleCardClick = () => {
    if (onNavigate) {
      onNavigate(`course-${course.id}`);
    }
  };

  const handleEnrollClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onNavigate) {
      onNavigate('contact', { courseTitle: course.title });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="h-full"
    >
      <Card className="overflow-hidden h-full flex flex-col hover:shadow-xl transition-all duration-300 group border-2 hover:border-primary/20 cursor-pointer"
        onClick={handleCardClick}>
        <div className="relative overflow-hidden">
          <ImageWithFallback
            src={course.image}
            alt={course.title}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
          />
          
          {/* Overlay with badges */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Top badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            {course.isPopular && (
              <Badge className="bg-orange-500 text-white border-orange-600">
                🔥 Popular
              </Badge>
            )}
            {course.isFeatured && (
              <Badge className="bg-blue-500 text-white border-blue-600">
                ⭐ Featured
              </Badge>
            )}
            {discount > 0 && (
              <Badge className="bg-red-500 text-white border-red-600">
                {discount}% OFF
              </Badge>
            )}
          </div>

          {/* Level badge */}
          <div className="absolute top-3 right-3">
            <Badge className={getLevelColor(course.level)}>
              {course.level}
            </Badge>
          </div>



          {/* Bottom info */}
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
        
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start mb-2">
            <Badge variant="secondary" className="text-xs">
              {course.category}
            </Badge>
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <Users className="w-3 h-2" />
              <span>{course.students.toLocaleString()}</span>
            </div>
          </div>
          <CardTitle className="line-clamp-2 font-bold text-black">
            {course.title}
          </CardTitle>
          {/* <p className="text-sm text-gray-600">by {course.instructor}</p> */}
        </CardHeader>
        
        <CardContent className="pt-0 flex-1 flex flex-col">
          <p className="text-sm text-gray-600 mb-4 line-clamp-3 flex-1">
            {course.description}
          </p>
          
          {/* Course stats */}
          <div className="grid grid-cols-2 gap-4 mb-4 text-xs text-gray-600">
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>{course.handsOnProjects} projects</span>
            </div>
          </div>
          
          {/* Price and CTA */}
          <div className="flex justify-between items-end mt-auto">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-primary">₹{course.price}</span>
              {course.originalPrice && (
                <span className="text-sm text-gray-500 line-through">₹{course.originalPrice}</span>
              )}
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="sm" 
                className="bg-primary hover:bg-primary/90"
                onClick={handleEnrollClick}
              >
                Enroll Now
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}