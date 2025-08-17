import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { BookOpen, Users, Download, Search, Award, Clock, Star, TrendingUp, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { mockBooks } from "../../data/mockData";
import { useRef, useState, useEffect } from "react";

interface LandingPageProps {
  onNavigate: (page: string) => void;
  isLoggedIn: boolean;
}

export function LandingPage({ onNavigate, isLoggedIn }: LandingPageProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const features = [
    {
      icon: BookOpen,
      title: "Extensive Digital Collection",
      description: "Access thousands of books, research papers, and educational materials"
    },
    {
      icon: Search,
      title: "Advanced Search",
      description: "Find exactly what you need with our powerful search and filter system"
    },
    {
      icon: Download,
      title: "Easy Downloads",
      description: "Download books for offline reading with secure access controls"
    },
    {
      icon: Users,
      title: "Community Access",
      description: "Serving the educational needs of Bulacan province residents"
    }
  ];

  // Get featured books (most popular)
  const featuredBooks = mockBooks
    .sort((a, b) => b.downloadCount - a.downloadCount)
    .slice(0, 5);

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScrollButtons);
      checkScrollButtons(); // Initial check
      return () => container.removeEventListener('scroll', checkScrollButtons);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Welcome to
                <span className="text-primary block">Bulacan Provincial Library</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Your gateway to knowledge and learning. Access our comprehensive digital repository 
                of books, research materials, and educational resources serving the province of Bulacan.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                {!isLoggedIn ? (
                  <>
                    <Button 
                      size="lg" 
                      onClick={() => onNavigate('login')}
                      className="text-lg px-8 py-3"
                    >
                      Get Started
                    </Button>
                    <Button 
                      variant="outline" 
                      size="lg"
                      onClick={() => onNavigate('catalog')}
                      className="text-lg px-8 py-3"
                    >
                      Browse Catalog
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      size="lg" 
                      onClick={() => onNavigate('dashboard')}
                      className="text-lg px-8 py-3"
                    >
                      Go to Dashboard
                    </Button>
                    <Button 
                      variant="outline" 
                      size="lg"
                      onClick={() => onNavigate('catalog')}
                      className="text-lg px-8 py-3"
                    >
                      Browse Catalog
                    </Button>
                  </>
                )}
              </div>
            </div>

            <div className="relative">
              <ImageWithFallback
                src="https://i.imgur.com/s5aRsZk.jpeg"
                alt="Library"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold text-gray-900">Featured Books</h2>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our most popular and highly recommended books from various categories
            </p>
          </div>

          {/* Custom Scrollable Container */}
          <div className="relative">
            {/* Left fade gradient */}
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            
            {/* Right fade gradient */}
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
            
            {/* Left scroll button */}
            {canScrollLeft && (
              <Button
                variant="ghost"
                size="sm"
                onClick={scrollLeft}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/80 backdrop-blur-sm shadow-lg hover:bg-white/90 border border-gray-200"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            )}
            
            {/* Right scroll button */}
            {canScrollRight && (
              <Button
                variant="ghost"
                size="sm"
                onClick={scrollRight}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/80 backdrop-blur-sm shadow-lg hover:bg-white/90 border border-gray-200"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}

            {/* Scrollable content */}
            <div 
              ref={scrollContainerRef}
              className="overflow-x-auto scrollbar-hide pb-4"
              style={{ 
                scrollbarWidth: 'none', 
                msOverflowStyle: 'none',
                WebkitScrollbar: { display: 'none' }
              }}
            >
              <div className="flex gap-6 w-max px-8">
                {featuredBooks.map((book) => (
                  <Card 
                    key={book.id} 
                    className="group hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden w-80 flex-shrink-0"
                    onClick={() => onNavigate(`book-${book.id}`)}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <ImageWithFallback
                        src={book.coverUrl}
                        alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 right-3">
                        <Badge variant="secondary" className="bg-white/90 text-gray-900">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          Popular
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">
                        {book.title}
                      </h3>
                      <p className="text-gray-600 mb-3">by {book.author}</p>
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline">{book.genre}</Badge>
                        <span className="text-sm text-gray-500">{book.year}</span>
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                        {book.description}
                      </p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Download className="h-4 w-4" />
                          {book.downloadCount.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-4 w-4" />
                          {book.viewCount.toLocaleString()}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => onNavigate('catalog')}
              className="px-8 py-3"
            >
              View All Books →
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose Our Digital Library?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide modern, accessible, and comprehensive digital library services 
              to support education and research in Bulacan province.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-blue-100 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                      <feature.icon className="h-6 w-6" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop"
                alt="Reading"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                To provide equitable access to information and knowledge resources that support 
                lifelong learning, research, and cultural preservation for the people of Bulacan province.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We are committed to bridging the digital divide and ensuring that quality educational 
                materials are accessible to all residents, from students to researchers and the general public.
              </p>
              
              <div className="flex items-center space-x-4 text-gray-600">
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span>24/7 Digital Access</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of learners and researchers who trust Bulacan Provincial Library 
            for their educational and research needs.
          </p>
          <Button 
            size="lg" 
            onClick={() => onNavigate(isLoggedIn ? 'dashboard' : 'login')}
            className="text-lg px-8 py-3 bg-white text-primary hover:bg-gray-100"
          >
            {isLoggedIn ? 'Go to Dashboard' : 'Join the Library'}
          </Button>
        </div>
      </section>
    </div>
  );
}