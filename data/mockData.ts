// Mock data for the Library Repository System

export interface Book {
  id: string;
  title: string;
  author: string;
  year: number;
  isbn: string;
  genre: string;
  description: string;
  coverUrl: string;
  available: boolean;
  viewCount: number;
  downloadCount: number;
  dateAdded: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  borrowedBooks: string[];
  downloadHistory: string[];
  savedBooks: string[];
  joinDate: string;
}

export interface Stats {
  totalBooks: number;
  totalUsers: number;
  totalDownloads: number;
  totalViews: number;
  topBooks: Book[];
  popularGenres: { genre: string; count: number }[];
  activeUsers: number;
}

export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'The History of Bulacan',
    author: 'Dr. Dexta Bernard',
    year: 2020,
    isbn: '978-971-000-001-1',
    genre: 'History',
    description: 'A comprehensive history of Bulacan province from pre-colonial times to the present.',
    coverUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop',
    available: true,
    viewCount: 1245,
    downloadCount: 567,
    dateAdded: '2024-01-15'
  },
  {
    id: '2',
    title: 'Filipino Literature Anthology',
    author: 'Prof. Kit Bolla',
    year: 2019,
    isbn: '978-971-000-002-2',
    genre: 'Literature',
    description: 'A collection of classic and contemporary Filipino literary works.',
    coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=400&fit=crop',
    available: true,
    viewCount: 2156,
    downloadCount: 891,
    dateAdded: '2024-01-10'
  },
  {
    id: '3',
    title: 'Philippine Economics and Development',
    author: 'Dr. Vincent James',
    year: 2021,
    isbn: '978-971-000-003-3',
    genre: 'Economics',
    description: 'An analysis of Philippine economic policies and their impact on development.',
    coverUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
    available: false,
    viewCount: 876,
    downloadCount: 234,
    dateAdded: '2024-01-20'
  },
  {
    id: '4',
    title: 'Introduction to Computer Science',
    author: 'Prof. Edeta Balaeryo',
    year: 2022,
    isbn: '978-971-000-004-4',
    genre: 'Technology',
    description: 'A beginner-friendly guide to computer science fundamentals.',
    coverUrl: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=300&h=400&fit=crop',
    available: true,
    viewCount: 3421,
    downloadCount: 1567,
    dateAdded: '2024-02-01'
  },
  {
    id: '5',
    title: 'Environmental Science in the Philippines',
    author: 'Dr. Mexen Kuanko',
    year: 2023,
    isbn: '978-971-000-005-5',
    genre: 'Science',
    description: 'Understanding environmental challenges and solutions in the Philippines.',
    coverUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=400&fit=crop',
    available: true,
    viewCount: 1789,
    downloadCount: 723,
    dateAdded: '2024-02-10'
  },
  {
    id: '6',
    title: 'Modern Philippine Art',
    author: 'Artist Collective',
    year: 2020,
    isbn: '978-971-000-006-6',
    genre: 'Arts',
    description: 'A visual journey through contemporary Philippine art movements.',
    coverUrl: 'https://images.unsplash.com/photo-1541367777708-7905fe65c26e?w=300&h=400&fit=crop',
    available: true,
    viewCount: 654,
    downloadCount: 289,
    dateAdded: '2024-01-25'
  }
];

export const mockCurrentUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@email.com',
  role: 'user',
  borrowedBooks: ['1', '4'],
  downloadHistory: ['1', '2', '4', '5'],
  savedBooks: ['2', '3', '6'],
  joinDate: '2023-12-01'
};

export const mockAdminUser: User = {
  id: '2',
  name: 'Admin User',
  email: 'admin@bulacan.library.gov.ph',
  role: 'admin',
  borrowedBooks: [],
  downloadHistory: [],
  savedBooks: [],
  joinDate: '2023-01-01'
};

export const mockStats: Stats = {
  totalBooks: 1247,
  totalUsers: 5683,
  totalDownloads: 12456,
  totalViews: 45321,
  topBooks: mockBooks.slice(0, 5),
  popularGenres: [
    { genre: 'Technology', count: 234 },
    { genre: 'Literature', count: 189 },
    { genre: 'History', count: 156 },
    { genre: 'Science', count: 134 },
    { genre: 'Arts', count: 98 }
  ],
  activeUsers: 1234
};