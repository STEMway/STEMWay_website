import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    description: string;
    image: string;
    category: string;
    rating: number;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    classGroup: string;
    isFeatured?: boolean;
  };
  variant?: 'default' | 'featured';
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-800';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className={`overflow-hidden transition-all duration-300 hover:shadow-xl group border-2 hover:border-blue-200 ${variant === 'featured' ? 'border-orange-200 shadow-md' : ''}`}>
        <div className="relative overflow-hidden">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Quick view button */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            whileHover={{ scale: 1.1 }}
          >
            <Button size="sm" className="bg-white/90 text-gray-900 hover:bg-white">
              <Eye className="w-4 h-4 mr-2" />
              Quick View
            </Button>
          </motion.div>
          
          {product.isFeatured && (
            <Badge className="absolute top-2 right-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
              ⭐ Star Kit
            </Badge>
          )}
          <Badge 
            className={`absolute top-2 left-2 ${getDifficultyColor(product.difficulty)} border-0`}
            variant="secondary"
          >
            {product.difficulty}
          </Badge>
        </div>
      
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="line-clamp-2 font-bold text-black">{product.name}</CardTitle>
            <CardDescription className="text-sm text-muted-foreground mt-1">
              {product.category} • {product.classGroup} Class
            </CardDescription>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm">{product.rating}</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
          {product.description}
        </p>
        
        <div className="flex justify-center">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button size="sm" className="flex items-center space-x-2 text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
              <ShoppingCart className="w-4 h-4" />
              <span>Request Kit</span>
            </Button>
          </motion.div>
        </div>
      </CardContent>
    </Card>
    </motion.div>
  );
}