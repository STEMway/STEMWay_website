import { useState } from 'react';
import { ProductCard } from './ProductCard';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { Search, Filter } from 'lucide-react';

const allProducts = [
  // 6-8th Class Products
  {
    id: '1',
    name: 'Electronic Starter Kit',
    description: 'Safe snap-together circuits with LEDs, buzzers, and motors. Perfect introduction to electronics.',
    image: 'https://github.com/STEMway/website/blob/main/Basic%20Electronics.png?raw=true',
    difficulty: 'Beginner' as const,
    classGroup: '6-8th',
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Starter Robotic Kit',
    description: 'Build working machines with gears, levers, and pulleys. Includes comprehensive instruction manual.',
    image: 'https://github.com/STEMway/website/blob/main/Basic%20Robotics.png?raw=true',
    category: 'Mechanical',
    rating: 4.7,
    difficulty: 'Beginner' as const,
    classGroup: '6-8th',
  },
  {
    id: '3',
    name: 'Programmable Robot Car',
    description: 'Simple robot car with visual programming interface. Learn coding through interactive play.',
    image: 'https://github.com/STEMway/website/blob/main/Basic%20Robotics.png?raw=true',
    category: 'Robotics',
    rating: 4.9,
    difficulty: 'Intermediate' as const,
    classGroup: '6-8th',
  },
  {
    id: '4',
    name: 'Science Explorer Kit',
    description: 'Comprehensive science experiments covering physics, chemistry, and biology concepts.',
    image: 'https://github.com/STEMway/website/blob/main/Basic%20Electronics.png?raw=true',
    category: 'Science',
    rating: 4.6,
    difficulty: 'Intermediate' as const,
    classGroup: '6-8th',
  },
  {
    id: '5',
    name: 'Basic 3D Printing Kit',
    description: 'Introduction to 3D printing with pre-designed models and simple design software.',
    image: 'https://github.com/STEMway/website/blob/main/Basic%20Robotics.png?raw=true',
    category: 'Electronics',
    category: 'Technology',
    rating: 4.5,
    difficulty: 'Intermediate' as const,
    classGroup: '6-8th',
  },
  {
    id: '6',
    name: 'Mathematics Modeling Kit',
    description: 'Physical models and manipulatives to understand complex mathematical concepts.',
    image: 'https://github.com/STEMway/website/blob/main/Basic%20Electronics.png?raw=true',
    category: 'Mathematics',
    rating: 4.4,
    difficulty: 'Beginner' as const,
    classGroup: '6-8th',
  },

  // 9-12th Class Products
  {
    id: '7',
    name: 'Arduino Advanced Development Kit',
    description: 'Complete Arduino learning kit with sensors, actuators, and comprehensive programming guide.',
    image: 'https://github.com/STEMway/website/blob/main/Basic%20Robotics.png?raw=true',
    category: 'Electronics',
    rating: 4.9,
    difficulty: 'Advanced' as const,
    classGroup: '9-12th',
    isFeatured: true,
  },
  {
    id: '8',
    name: 'AI & Machine Learning Platform',
    description: 'Build and program advanced robots with computer vision and machine learning capabilities.',
    image: 'https://github.com/STEMway/website/blob/main/Basic%20Electronics.png?raw=true',
    category: 'Robotics',
    rating: 4.8,
    difficulty: 'Advanced' as const,
    classGroup: '9-12th',
    isFeatured: true,
  },
  {
    id: '9',
    name: 'IoT Smart Home Kit',
    description: 'WiFi-enabled development board for Internet of Things projects and smart device creation.',
    image: 'https://github.com/STEMway/website/blob/main/Basic%20Robotics.png?raw=true',
    category: 'Electronics',
    category: 'Electronics',
    rating: 4.7,
    difficulty: 'Advanced' as const,
    classGroup: '9-12th',
  },
  {
    id: '10',
    name: 'Professional Drone Building Kit',
    description: 'Build your own quadcopter drone with camera and programmable autonomous flight controls.',
    image: 'https://github.com/STEMway/website/blob/main/Basic%20Electronics.png?raw=true',
    category: 'Drones',
    rating: 4.6,
    difficulty: 'Advanced' as const,
    classGroup: '9-12th',
  },
  {
    id: '11',
    name: 'Embedded Systems Lab Kit',
    description: 'Professional embedded systems kit with ARM processor and comprehensive development tools.',
    image: 'https://github.com/STEMway/website/blob/main/Basic%20Robotics.png?raw=true',
    category: 'Electronics',
    rating: 4.8,
    difficulty: 'Advanced' as const,
    classGroup: '9-12th',
  },
  {
    id: '12',
    name: 'Advanced Research Project Kit',
    description: 'Complete research-grade equipment for conducting independent STEM research projects.',
    image: 'https://github.com/STEMway/website/blob/main/Basic%20Electronics.png?raw=true',
    category: 'Research',
    rating: 4.9,
    difficulty: 'Advanced' as const,
    classGroup: '9-12th',
  },
];

const categories = ['All', 'Electronics', 'Mechanical', 'Robotics', 'Science', 'Technology', 'Mathematics', 'Drones', 'Research'];
const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const classGroups = ['All', '6-8th', '9-12th'];

export function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedClassGroup, setSelectedClassGroup] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  const filteredProducts = allProducts
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesDifficulty = selectedDifficulty === 'All' || product.difficulty === selectedDifficulty;
      const matchesClassGroup = selectedClassGroup === 'All' || product.classGroup === selectedClassGroup;
      
      return matchesSearch && matchesCategory && matchesDifficulty && matchesClassGroup;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our STEM Kits
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Class-appropriate hands-on learning kits designed to inspire creativity 
              and accelerate STEM education for every stage of development.
            </p>
          </div>
        </div>
      </section>

      {/* Class Group Quick Filter */}
      <section className="bg-gradient-to-r from-blue-50 to-cyan-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Shop by Class Group</h3>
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
                  {classGroup === 'All' ? 'All Classes' : `${classGroup} Class`}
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
                placeholder="Search kits..."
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

              <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Difficulty" />
                </SelectTrigger>
                <SelectContent>
                  {difficulties.map(difficulty => (
                    <SelectItem key={difficulty} value={difficulty}>
                      {difficulty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name A-Z</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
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
            {selectedDifficulty !== 'All' && (
              <Badge 
                variant="secondary" 
                className="cursor-pointer"
                onClick={() => setSelectedDifficulty('All')}
              >
                {selectedDifficulty} ✕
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

      {/* Products Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search criteria or clear the filters.
              </p>
              <Button 
                variant="outline"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                  setSelectedDifficulty('All');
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
                  Showing {filteredProducts.length} of {allProducts.length} products
                  {selectedClassGroup !== 'All' && ` for ${selectedClassGroup} class`}
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product}
                    variant={product.isFeatured ? 'featured' : 'default'}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* B2B Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6" style={{ color: '#FFC067' }}>
            Bulk Orders & Educational Partnerships
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Special pricing and support for schools, universities, and educational institutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Request Quote
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-white hover:bg-white hover:text-black"
              style={{ color: 'black' }}
            >
              Educational Programs
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}