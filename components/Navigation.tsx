import { Button } from "./ui/button";
import { Bell, User, BookOpen, BarChart3, LogOut, Heart } from "lucide-react";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Badge } from "./ui/badge";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isLoggedIn: boolean;
  userRole?: 'user' | 'admin';
  userName?: string;
  onLogout: () => void;
}

export function Navigation({ 
  currentPage, 
  onNavigate, 
  isLoggedIn, 
  userRole, 
  userName,
  onLogout
}: NavigationProps) {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <div 
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => onNavigate('landing')}
            >
              <BookOpen className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Bulacan Provincial Library</h1>
                <p className="text-sm text-gray-500">Digital Repository</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center space-x-2">
            {isLoggedIn && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onNavigate('profile')}
                  className="hidden md:inline-flex items-center space-x-1"
                >
                  <Heart className="h-4 w-4" />
                  <span>Favorites</span>
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="relative"
                >
                  <Bell className="h-4 w-4" />
                  <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs">
                    3
                  </Badge>
                </Button>
              </>
            )}
          </div>

          {/* Navigation Items */}
          <div className="flex items-center space-x-4">
            <Button
              variant={currentPage === 'landing' ? 'default' : 'ghost'}
              onClick={() => onNavigate('landing')}
              className="hidden md:inline-flex"
            >
              Home
            </Button>
            
            <Button
              variant={currentPage === 'catalog' ? 'default' : 'ghost'}
              onClick={() => onNavigate('catalog')}
              className="hidden md:inline-flex"
            >
              Catalog
            </Button>

            {isLoggedIn ? (
              <>
                {userRole === 'admin' && (
                  <Button
                    variant={currentPage === 'admin' ? 'default' : 'ghost'}
                    onClick={() => onNavigate('admin')}
                    className="hidden md:inline-flex"
                  >
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Admin
                  </Button>
                )}

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span className="hidden md:inline">{userName}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onClick={() => onNavigate('dashboard')}>
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onNavigate('profile')}>
                      Profile
                    </DropdownMenuItem>
                    {userRole === 'admin' && (
                      <>
                        <DropdownMenuItem onClick={() => onNavigate('admin')}>
                          Admin Panel
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onNavigate('statistics')}>
                          Statistics
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuItem onClick={onLogout} className="text-red-600">
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <Button onClick={() => onNavigate('login')}>
                Login
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}