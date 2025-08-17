import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { 
  TrendingUp, 
  Users, 
  BookOpen, 
  Download, 
  Eye,
  Calendar,
  Award,
  Activity
} from "lucide-react";
import { mockStats, mockBooks } from "../../data/mockData";

interface StatisticsPageProps {
  onNavigate: (page: string) => void;
}

export function StatisticsPage({ onNavigate }: StatisticsPageProps) {
  // Sample data for charts
  const monthlyDownloads = [
    { month: 'Jan', downloads: 1200, views: 4500 },
    { month: 'Feb', downloads: 1800, views: 5200 },
    { month: 'Mar', downloads: 1500, views: 4800 },
    { month: 'Apr', downloads: 2200, views: 6100 },
    { month: 'May', downloads: 2800, views: 7300 },
    { month: 'Jun', downloads: 3100, views: 8200 },
    { month: 'Jul', downloads: 2900, views: 7800 },
    { month: 'Aug', downloads: 3400, views: 8900 }
  ];

  const topBooksData = mockBooks
    .sort((a, b) => b.downloadCount - a.downloadCount)
    .slice(0, 10)
    .map(book => ({
      title: book.title.length > 25 ? book.title.substring(0, 25) + '...' : book.title,
      downloads: book.downloadCount,
      views: book.viewCount
    }));

  const genreData = mockStats.popularGenres.map(genre => ({
    name: genre.genre,
    value: genre.count,
    percentage: ((genre.count / mockStats.popularGenres.reduce((sum, g) => sum + g.count, 0)) * 100).toFixed(1)
  }));

  const userActivityData = [
    { day: 'Mon', activeUsers: 1200, newUsers: 45 },
    { day: 'Tue', activeUsers: 1350, newUsers: 52 },
    { day: 'Wed', activeUsers: 1180, newUsers: 38 },
    { day: 'Thu', activeUsers: 1420, newUsers: 61 },
    { day: 'Fri', activeUsers: 1580, newUsers: 72 },
    { day: 'Sat', activeUsers: 1100, newUsers: 28 },
    { day: 'Sun', activeUsers: 950, newUsers: 35 }
  ];

  const COLORS = ['#1A73E8', '#34A853', '#FBBC04', '#EA4335', '#9C27B0', '#FF9800'];

  const keyMetrics = [
    {
      title: "Total Library Usage",
      value: `${mockStats.totalViews.toLocaleString()} views`,
      change: "+12.5%",
      changeType: "increase",
      icon: Eye,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Download Success Rate",
      value: "98.7%",
      change: "+0.3%",
      changeType: "increase",
      icon: Download,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "User Engagement",
      value: "4.2/5",
      change: "+0.1",
      changeType: "increase",
      icon: Activity,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      title: "Collection Growth",
      value: "+12 books",
      change: "this month",
      changeType: "neutral",
      icon: BookOpen,
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Library Statistics</h1>
          <p className="text-gray-600">
            Comprehensive analytics and insights into library performance
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {keyMetrics.map((metric, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                    <p className={`text-sm ${
                      metric.changeType === 'increase' ? 'text-green-600' : 
                      metric.changeType === 'decrease' ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {metric.change}
                    </p>
                  </div>
                  <div className={`p-3 rounded-full ${metric.bgColor}`}>
                    <metric.icon className={`h-6 w-6 ${metric.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Monthly Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Monthly Trends
              </CardTitle>
              <CardDescription>Downloads and page views over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyDownloads}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="downloads" 
                    stroke="#1A73E8" 
                    strokeWidth={2}
                    name="Downloads"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="views" 
                    stroke="#34A853" 
                    strokeWidth={2}
                    name="Views"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* User Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Daily User Activity
              </CardTitle>
              <CardDescription>Active users and new registrations</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={userActivityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="activeUsers" fill="#1A73E8" name="Active Users" />
                  <Bar dataKey="newUsers" fill="#34A853" name="New Users" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Top Downloaded Books */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Most Downloaded Books
              </CardTitle>
              <CardDescription>Top 10 books by download count</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={topBooksData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="title" type="category" width={150} />
                  <Tooltip />
                  <Bar dataKey="downloads" fill="#1A73E8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Genre Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Genre Distribution
              </CardTitle>
              <CardDescription>Popular book categories</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={genreData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {genreData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              
              <div className="mt-4 space-y-2">
                {genreData.map((genre, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      ></div>
                      <span className="text-sm">{genre.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">{genre.value}</span>
                      <Badge variant="outline" className="text-xs">
                        {genre.percentage}%
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Statistics Table */}
        <Card>
          <CardHeader>
            <CardTitle>Book Performance Details</CardTitle>
            <CardDescription>Comprehensive view of all books in the library</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4">Book Title</th>
                    <th className="text-left p-4">Author</th>
                    <th className="text-left p-4">Genre</th>
                    <th className="text-left p-4">Views</th>
                    <th className="text-left p-4">Downloads</th>
                    <th className="text-left p-4">Conversion Rate</th>
                    <th className="text-left p-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockBooks.slice(0, 10).map(book => {
                    const conversionRate = ((book.downloadCount / book.viewCount) * 100).toFixed(1);
                    return (
                      <tr key={book.id} className="border-b hover:bg-gray-50">
                        <td className="p-4">
                          <div className="flex items-center space-x-3">
                            <img 
                              src={book.coverUrl} 
                              alt={book.title}
                              className="w-10 h-12 object-cover rounded"
                            />
                            <div>
                              <p className="font-medium text-sm">{book.title}</p>
                              <p className="text-xs text-gray-600">{book.isbn}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-sm">{book.author}</td>
                        <td className="p-4">
                          <Badge variant="outline" className="text-xs">{book.genre}</Badge>
                        </td>
                        <td className="p-4 text-sm">{book.viewCount.toLocaleString()}</td>
                        <td className="p-4 text-sm">{book.downloadCount.toLocaleString()}</td>
                        <td className="p-4 text-sm">{conversionRate}%</td>
                        <td className="p-4">
                          <Badge variant={book.available ? "default" : "secondary"} className="text-xs">
                            {book.available ? "Available" : "Borrowed"}
                          </Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Export and Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Export & Reports</CardTitle>
            <CardDescription>Generate reports and export data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Select defaultValue="monthly">
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly Report</SelectItem>
                  <SelectItem value="monthly">Monthly Report</SelectItem>
                  <SelectItem value="quarterly">Quarterly Report</SelectItem>
                  <SelectItem value="yearly">Yearly Report</SelectItem>
                </SelectContent>
              </Select>
              
              <Select defaultValue="all">
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select data type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Data</SelectItem>
                  <SelectItem value="downloads">Downloads Only</SelectItem>
                  <SelectItem value="users">User Activity</SelectItem>
                  <SelectItem value="books">Book Performance</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors">
                  Export to CSV
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                  Export to PDF
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}