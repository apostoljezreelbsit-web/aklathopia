import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { LandingPage } from "./components/pages/LandingPage";
import { LoginPage } from "./components/pages/LoginPage";
import { UserDashboard } from "./components/pages/UserDashboard";
import { CatalogPage } from "./components/pages/CatalogPage";
import { BookDetailsPage } from "./components/pages/BookDetailsPage";
import { AdminDashboard } from "./components/pages/AdminDashboard";
import { StatisticsPage } from "./components/pages/StatisticsPage";
import { ProfilePage } from "./components/pages/ProfilePage";
import { User } from "./data/mockData";

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const isLoggedIn = currentUser !== null;

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('landing');
  };

  const handleNavigation = (page: string) => {
    setCurrentPage(page);
  };

  const handleViewBook = (bookId: string) => {
    setCurrentPage(`book-${bookId}`);
  };

  const renderCurrentPage = () => {
    // Handle book details pages
    if (currentPage.startsWith('book-')) {
      const bookId = currentPage.replace('book-', '');
      return (
        <BookDetailsPage 
          bookId={bookId}
          onNavigate={handleNavigation}
          isLoggedIn={isLoggedIn}
        />
      );
    }

    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage 
            onNavigate={handleNavigation}
            isLoggedIn={isLoggedIn}
          />
        );
      
      case 'login':
        return (
          <LoginPage 
            onLogin={handleLogin}
            onNavigate={handleNavigation}
          />
        );
      
      case 'dashboard':
        if (!currentUser) {
          handleNavigation('login');
          return null;
        }
        return (
          <UserDashboard 
            user={currentUser}
            onNavigate={handleNavigation}
            onViewBook={handleViewBook}
          />
        );
      
      case 'catalog':
        return (
          <CatalogPage 
            onViewBook={handleViewBook}
          />
        );
      
      case 'admin':
        if (!currentUser || currentUser.role !== 'admin') {
          handleNavigation('landing');
          return null;
        }
        return (
          <AdminDashboard 
            onNavigate={handleNavigation}
          />
        );
      
      case 'statistics':
        if (!currentUser || currentUser.role !== 'admin') {
          handleNavigation('landing');
          return null;
        }
        return (
          <StatisticsPage 
            onNavigate={handleNavigation}
          />
        );
      
      case 'profile':
        if (!currentUser) {
          handleNavigation('login');
          return null;
        }
        return (
          <ProfilePage 
            user={currentUser}
            onNavigate={handleNavigation}
            onViewBook={handleViewBook}
          />
        );
      
      default:
        return (
          <LandingPage 
            onNavigate={handleNavigation}
            isLoggedIn={isLoggedIn}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation
        currentPage={currentPage}
        onNavigate={handleNavigation}
        isLoggedIn={isLoggedIn}
        userRole={currentUser?.role}
        userName={currentUser?.name}
        onLogout={handleLogout}
      />
      
      {renderCurrentPage()}
    </div>
  );
}