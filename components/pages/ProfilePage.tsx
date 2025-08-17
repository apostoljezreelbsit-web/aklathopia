import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { BookCard } from "../BookCard";
import { 
  User, 
  Mail, 
  Calendar, 
  BookOpen, 
  Download, 
  Heart, 
  Settings,
  Save,
  Edit
} from "lucide-react";
import { mockBooks, mockCurrentUser, User as UserType } from "../../data/mockData";

interface ProfilePageProps {
  user: UserType;
  onNavigate: (page: string) => void;
  onViewBook: (bookId: string) => void;
}

export function ProfilePage({ user, onNavigate, onViewBook }: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const borrowedBooks = mockBooks.filter(book => user.borrowedBooks.includes(book.id));
  const downloadedBooks = mockBooks.filter(book => user.downloadHistory.includes(book.id));
  const savedBooks = mockBooks.filter(book => user.savedBooks.includes(book.id));

  const userStats = [
    {
      label: "Member Since",
      value: new Date(user.joinDate).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      icon: Calendar,
      color: "text-blue-600"
    },
    {
      label: "Books Borrowed",
      value: borrowedBooks.length.toString(),
      icon: BookOpen,
      color: "text-green-600"
    },
    {
      label: "Total Downloads",
      value: downloadedBooks.length.toString(),
      icon: Download,
      color: "text-purple-600"
    },
    {
      label: "Saved Books",
      value: savedBooks.length.toString(),
      icon: Heart,
      color: "text-red-600"
    }
  ];

  const handleSaveProfile = () => {
    // In a real app, this would update the user profile via API
    console.log("Updating profile:", editedUser);
    setIsEditing(false);
    // Show success message
  };

  const handleCancelEdit = () => {
    setEditedUser(user);
    setIsEditing(false);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex items-center space-x-6">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="" />
                  <AvatarFallback className="text-2xl">
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
                
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                  <p className="text-gray-600 flex items-center mt-2">
                    <Mail className="h-4 w-4 mr-2" />
                    {user.email}
                  </p>
                  <Badge variant="secondary" className="mt-2">
                    {user.role === 'admin' ? 'Administrator' : 'Library Member'}
                  </Badge>
                </div>
              </div>

              <div className="mt-6 md:mt-0">
                <Button 
                  variant="outline" 
                  onClick={() => setIsEditing(!isEditing)}
                  className="w-full md:w-auto"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  {isEditing ? 'Cancel' : 'Edit Profile'}
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t">
              {userStats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={`flex justify-center mb-2`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="borrowed" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="borrowed">Currently Reading</TabsTrigger>
                <TabsTrigger value="downloaded">Download History</TabsTrigger>
                <TabsTrigger value="saved">Saved Books</TabsTrigger>
              </TabsList>

              {/* Currently Reading */}
              <TabsContent value="borrowed">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-primary" />
                      Currently Reading ({borrowedBooks.length})
                    </CardTitle>
                    <CardDescription>
                      Books you have borrowed and are currently reading
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {borrowedBooks.length === 0 ? (
                      <div className="text-center py-8">
                        <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No books borrowed</h3>
                        <p className="text-gray-600 mb-4">
                          Browse our catalog to find books to read
                        </p>
                        <Button onClick={() => onNavigate('catalog')}>
                          Browse Catalog
                        </Button>
                      </div>
                    ) : (
                      <div className="grid md:grid-cols-2 gap-4">
                        {borrowedBooks.map(book => (
                          <BookCard
                            key={book.id}
                            book={book}
                            onViewDetails={onViewBook}
                            compact={true}
                            showStats={false}
                          />
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Download History */}
              <TabsContent value="downloaded">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Download className="h-5 w-5 text-primary" />
                      Download History ({downloadedBooks.length})
                    </CardTitle>
                    <CardDescription>
                      Books you have downloaded for offline reading
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {downloadedBooks.length === 0 ? (
                      <div className="text-center py-8">
                        <Download className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No downloads yet</h3>
                        <p className="text-gray-600 mb-4">
                          Start downloading books for offline reading
                        </p>
                        <Button onClick={() => onNavigate('catalog')}>
                          Find Books to Download
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {downloadedBooks.map(book => (
                          <div
                            key={book.id}
                            className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                            onClick={() => onViewBook(book.id)}
                          >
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
                                <span className="text-sm text-gray-500">Downloaded {book.year}</span>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm">
                              View Details
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Saved Books */}
              <TabsContent value="saved">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-primary" />
                      Saved Books ({savedBooks.length})
                    </CardTitle>
                    <CardDescription>
                      Books you have saved for later reading
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {savedBooks.length === 0 ? (
                      <div className="text-center py-8">
                        <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No saved books</h3>
                        <p className="text-gray-600 mb-4">
                          Save books to read them later
                        </p>
                        <Button onClick={() => onNavigate('catalog')}>
                          Discover Books
                        </Button>
                      </div>
                    ) : (
                      <div className="grid md:grid-cols-2 gap-4">
                        {savedBooks.map(book => (
                          <BookCard
                            key={book.id}
                            book={book}
                            onViewDetails={onViewBook}
                            compact={true}
                            showStats={true}
                          />
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-primary" />
                  Profile Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditing ? (
                  <>
                    <div>
                      <Label htmlFor="edit-name">Full Name</Label>
                      <Input
                        id="edit-name"
                        value={editedUser.name}
                        onChange={(e) => setEditedUser({...editedUser, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="edit-email">Email</Label>
                      <Input
                        id="edit-email"
                        type="email"
                        value={editedUser.email}
                        onChange={(e) => setEditedUser({...editedUser, email: e.target.value})}
                      />
                    </div>
                    <div className="flex space-x-2">
                      <Button onClick={handleSaveProfile} className="flex-1">
                        <Save className="h-4 w-4 mr-2" />
                        Save
                      </Button>
                      <Button variant="outline" onClick={handleCancelEdit} className="flex-1">
                        Cancel
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <Label>Full Name</Label>
                      <p className="text-sm text-gray-900 mt-1">{user.name}</p>
                    </div>
                    <div>
                      <Label>Email</Label>
                      <p className="text-sm text-gray-900 mt-1">{user.email}</p>
                    </div>
                    <div>
                      <Label>Account Type</Label>
                      <p className="text-sm text-gray-900 mt-1 capitalize">{user.role}</p>
                    </div>
                    <div>
                      <Label>Member Since</Label>
                      <p className="text-sm text-gray-900 mt-1">
                        {new Date(user.joinDate).toLocaleDateString()}
                      </p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Reading Goals */}
            <Card>
              <CardHeader>
                <CardTitle>Reading Goals</CardTitle>
                <CardDescription>Track your reading progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Monthly Goal</span>
                      <span>{downloadedBooks.length}/5 books</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min((downloadedBooks.length / 5) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Reading Streak</span>
                      <span>7 days</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: '70%' }}
                      ></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('catalog')}
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Browse Catalog
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('dashboard')}
                >
                  <User className="h-4 w-4 mr-2" />
                  Go to Dashboard
                </Button>
                {user.role === 'admin' && (
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => onNavigate('admin')}
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Admin Panel
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}