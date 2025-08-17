import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Alert, AlertDescription } from "../ui/alert";
import { 
  Users, 
  BookOpen, 
  Plus, 
  Edit, 
  Trash2, 
  Download, 
  Eye,
  TrendingUp,
  Calendar,
  Search,
  Filter
} from "lucide-react";
import { mockBooks, mockStats, Book } from "../../data/mockData";

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [selectedTab, setSelectedTab] = useState("overview");
  const [showAddBookModal, setShowAddBookModal] = useState(false);
  const [showEditBookModal, setShowEditBookModal] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // New book form data
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    year: new Date().getFullYear(),
    isbn: "",
    genre: "",
    description: "",
    coverUrl: ""
  });

  const filteredBooks = mockBooks.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || 
                         (statusFilter === "available" && book.available) ||
                         (statusFilter === "borrowed" && !book.available);
    return matchesSearch && matchesStatus;
  });

  const handleAddBook = () => {
    // In a real app, this would send to API
    console.log("Adding book:", newBook);
    setShowAddBookModal(false);
    setNewBook({
      title: "",
      author: "",
      year: new Date().getFullYear(),
      isbn: "",
      genre: "",
      description: "",
      coverUrl: ""
    });
    // Show success message
  };

  const handleEditBook = (book: Book) => {
    setEditingBook(book);
    setShowEditBookModal(true);
  };

  const handleDeleteBook = (bookId: string) => {
    if (confirm("Are you sure you want to delete this book?")) {
      // In a real app, this would send to API
      console.log("Deleting book:", bookId);
    }
  };

  const overviewStats = [
    {
      title: "Total Books",
      value: mockStats.totalBooks.toLocaleString(),
      change: "+12 this month",
      icon: BookOpen,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Active Users",
      value: mockStats.activeUsers.toLocaleString(),
      change: "+89 this week",
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "Total Downloads",
      value: mockStats.totalDownloads.toLocaleString(),
      change: "+234 today",
      icon: Download,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      title: "Page Views",
      value: mockStats.totalViews.toLocaleString(),
      change: "+1.2k today",
      icon: Eye,
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your library system and monitor performance</p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="books">Manage Books</TabsTrigger>
            <TabsTrigger value="users">Manage Users</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {overviewStats.map((stat, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-sm text-green-600">{stat.change}</p>
                      </div>
                      <div className={`p-3 rounded-full ${stat.bgColor}`}>
                        <stat.icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Downloads</CardTitle>
                  <CardDescription>Latest book downloads by users</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockBooks.slice(0, 5).map(book => (
                      <div key={book.id} className="flex items-center space-x-4">
                        <img 
                          src={book.coverUrl} 
                          alt={book.title}
                          className="w-12 h-16 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm">{book.title}</h4>
                          <p className="text-sm text-gray-600">{book.author}</p>
                          <p className="text-xs text-gray-500">{book.downloadCount} downloads</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Popular Genres</CardTitle>
                  <CardDescription>Most downloaded book categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockStats.popularGenres.map((genre, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm font-medium">{genre.genre}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full"
                              style={{ width: `${(genre.count / 234) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600">{genre.count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button onClick={() => setShowAddBookModal(true)} className="h-24 flex-col">
                    <Plus className="h-6 w-6 mb-2" />
                    Add New Book
                  </Button>
                  <Button variant="outline" onClick={() => onNavigate('statistics')} className="h-24 flex-col">
                    <TrendingUp className="h-6 w-6 mb-2" />
                    View Analytics
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedTab('users')} className="h-24 flex-col">
                    <Users className="h-6 w-6 mb-2" />
                    Manage Users
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedTab('books')} className="h-24 flex-col">
                    <BookOpen className="h-6 w-6 mb-2" />
                    Book Catalog
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Books Management Tab */}
          <TabsContent value="books" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Book Management</CardTitle>
                  <CardDescription>Add, edit, and manage library books</CardDescription>
                </div>
                <Button onClick={() => setShowAddBookModal(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Book
                </Button>
              </CardHeader>
              <CardContent>
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search books..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Books</SelectItem>
                      <SelectItem value="available">Available</SelectItem>
                      <SelectItem value="borrowed">Borrowed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Books Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-4">Book</th>
                        <th className="text-left p-4">Author</th>
                        <th className="text-left p-4">Genre</th>
                        <th className="text-left p-4">Year</th>
                        <th className="text-left p-4">Status</th>
                        <th className="text-left p-4">Downloads</th>
                        <th className="text-left p-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBooks.map(book => (
                        <tr key={book.id} className="border-b hover:bg-gray-50">
                          <td className="p-4">
                            <div className="flex items-center space-x-3">
                              <img 
                                src={book.coverUrl} 
                                alt={book.title}
                                className="w-12 h-16 object-cover rounded"
                              />
                              <div>
                                <p className="font-semibold">{book.title}</p>
                                <p className="text-sm text-gray-600">{book.isbn}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">{book.author}</td>
                          <td className="p-4">
                            <Badge variant="outline">{book.genre}</Badge>
                          </td>
                          <td className="p-4">{book.year}</td>
                          <td className="p-4">
                            <Badge variant={book.available ? "default" : "secondary"}>
                              {book.available ? "Available" : "Borrowed"}
                            </Badge>
                          </td>
                          <td className="p-4">{book.downloadCount}</td>
                          <td className="p-4">
                            <div className="flex space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditBook(book)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteBook(book.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Management Tab */}
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage library users and their permissions</CardDescription>
              </CardHeader>
              <CardContent>
                <Alert>
                  <Users className="h-4 w-4" />
                  <AlertDescription>
                    User management features would include user registration approval, role management, 
                    and access control. This is a simplified demo interface.
                  </AlertDescription>
                </Alert>
                
                <div className="mt-6">
                  <div className="grid md:grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold">{mockStats.totalUsers}</div>
                        <div className="text-sm text-gray-600">Total Users</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold">{mockStats.activeUsers}</div>
                        <div className="text-sm text-gray-600">Active This Month</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold">24</div>
                        <div className="text-sm text-gray-600">New This Week</div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Analytics Overview</CardTitle>
                <CardDescription>Detailed statistics and trends</CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={() => onNavigate('statistics')} className="mb-4">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  View Detailed Statistics
                </Button>
                
                <Alert>
                  <TrendingUp className="h-4 w-4" />
                  <AlertDescription>
                    Advanced analytics including download trends, user engagement metrics, 
                    popular content analysis, and performance reports are available in the 
                    dedicated Statistics page.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Book Modal */}
        <Dialog open={showAddBookModal} onOpenChange={setShowAddBookModal}>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Book</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={newBook.title}
                  onChange={(e) => setNewBook({...newBook, title: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="author">Author</Label>
                <Input
                  id="author"
                  value={newBook.author}
                  onChange={(e) => setNewBook({...newBook, author: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="genre">Genre</Label>
                <Select value={newBook.genre} onValueChange={(value) => setNewBook({...newBook, genre: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select genre" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Technology">Technology</SelectItem>
                    <SelectItem value="Literature">Literature</SelectItem>
                    <SelectItem value="History">History</SelectItem>
                    <SelectItem value="Science">Science</SelectItem>
                    <SelectItem value="Arts">Arts</SelectItem>
                    <SelectItem value="Economics">Economics</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="year">Publication Year</Label>
                <Input
                  id="year"
                  type="number"
                  value={newBook.year}
                  onChange={(e) => setNewBook({...newBook, year: parseInt(e.target.value)})}
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="isbn">ISBN</Label>
                <Input
                  id="isbn"
                  value={newBook.isbn}
                  onChange={(e) => setNewBook({...newBook, isbn: e.target.value})}
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="coverUrl">Cover Image URL</Label>
                <Input
                  id="coverUrl"
                  value={newBook.coverUrl}
                  onChange={(e) => setNewBook({...newBook, coverUrl: e.target.value})}
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newBook.description}
                  onChange={(e) => setNewBook({...newBook, description: e.target.value})}
                  rows={3}
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2 mt-6">
              <Button variant="outline" onClick={() => setShowAddBookModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddBook}>
                Add Book
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}