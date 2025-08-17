import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { BookCard } from "../BookCard";
import { 
  BookOpen, 
  Download, 
  Heart, 
  TrendingUp, 
  Clock, 
  Star,
  ArrowRight,
  Calendar
} from "lucide-react";
import { mockBooks, mockCurrentUser, User } from "../../data/mockData";

interface UserDashboardProps {
  user: User;
  onNavigate: (page: string) => void;
  onViewBook: (bookId: string) => void;
}

export function UserDashboard({ user, onNavigate, onViewBook }: UserDashboardProps) {
  const borrowedBooks = mockBooks.filter(book => user.borrowedBooks.includes(book.id));
  const downloadedBooks = mockBooks.filter(book => user.downloadHistory.includes(book.id));
  const savedBooks = mockBooks.filter(book => user.savedBooks.includes(book.id));
  const recommendedBooks = mockBooks.filter(book => !user.downloadHistory.includes(book.id)).slice(0, 4);
  const recentlyAdded = mockBooks.slice(0, 3);

  const quickStats = [
    {
      label: "Books Borrowed",
      value: borrowedBooks.length,
      icon: BookOpen,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      label: "Downloaded",
      value: downloadedBooks.length,
      icon: Download,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      label: "Saved Books",
      value: savedBooks.length,
      icon: Heart,
      color: "text-red-600",
      bgColor: "bg-red-100"
    },
    {
      label: "Days Active",
      value: Math.floor((new Date().getTime() - new Date(user.joinDate).getTime()) / (1000 * 3600 * 24)),
      icon: Calendar,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-600">
            Ready to continue your learning journey? Here's what's waiting for you.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {quickStats.map((stat, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Current Reading */}
            {borrowedBooks.length > 0 && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-primary" />
                      Currently Reading
                    </CardTitle>
                    <CardDescription>
                      Books you have borrowed and are currently reading
                    </CardDescription>
                  </div>
                  <Button variant="outline" onClick={() => onNavigate('profile')}>
                    View All
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {borrowedBooks.slice(0, 2).map(book => (
                      <BookCard
                        key={book.id}
                        book={book}
                        onViewDetails={onViewBook}
                        compact={true}
                        showStats={false}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Recommended for You */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-primary" />
                    Recommended for You
                  </CardTitle>
                  <CardDescription>
                    Based on your reading history and preferences
                  </CardDescription>
                </div>
                <Button variant="outline" onClick={() => onNavigate('catalog')}>
                  <ArrowRight className="h-4 w-4 ml-2" />
                  Browse More
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {recommendedBooks.map(book => (
                    <BookCard
                      key={book.id}
                      book={book}
                      onViewDetails={onViewBook}
                      compact={true}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recently Added */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Recently Added
                  </CardTitle>
                  <CardDescription>
                    New books added to our collection
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentlyAdded.map(book => (
                    <div key={book.id} className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer" onClick={() => onViewBook(book.id)}>
                      <img 
                        src={book.coverUrl} 
                        alt={book.title}
                        className="w-16 h-20 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{book.title}</h4>
                        <p className="text-sm text-gray-600">by {book.author}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <Badge variant="outline">{book.genre}</Badge>
                          <span className="text-sm text-gray-500">{book.year}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => onNavigate('catalog')}
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Browse Catalog
                </Button>
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => onNavigate('profile')}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download History
                </Button>
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => onNavigate('profile')}
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Saved Books
                </Button>
              </CardContent>
            </Card>

            {/* Reading Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Reading Goals</CardTitle>
                <CardDescription>Your progress this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Books Read</span>
                      <span>{downloadedBooks.length}/10</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min((downloadedBooks.length / 10) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Days Active</span>
                      <span>12/30</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: '40%' }}
                      ></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Saved Books Preview */}
            {savedBooks.length > 0 && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Saved Books</CardTitle>
                    <CardDescription>{savedBooks.length} books saved</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => onNavigate('profile')}>
                    View All
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {savedBooks.slice(0, 3).map(book => (
                      <div key={book.id} className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded" onClick={() => onViewBook(book.id)}>
                        <img 
                          src={book.coverUrl} 
                          alt={book.title}
                          className="w-8 h-10 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{book.title}</p>
                          <p className="text-xs text-gray-500 truncate">{book.author}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}