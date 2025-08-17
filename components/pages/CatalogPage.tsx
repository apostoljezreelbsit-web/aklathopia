import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { BookCard } from "../BookCard";
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  SlidersHorizontal,
  TrendingUp,
  Calendar,
  Download,
  Eye
} from "lucide-react";
import { mockBooks, Book } from "../../data/mockData";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";

interface CatalogPageProps {
  onViewBook: (bookId: string) => void;
}

export function CatalogPage({ onViewBook }: CatalogPageProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('mostViewed');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter states
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedYearRange, setSelectedYearRange] = useState<[number, number]>([2000, 2024]);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [selectedAuthor, setSelectedAuthor] = useState('');

  // Get unique values for filters
  const genres = Array.from(new Set(mockBooks.map(book => book.genre)));
  const authors = Array.from(new Set(mockBooks.map(book => book.author)));
  const years = Array.from(new Set(mockBooks.map(book => book.year))).sort((a, b) => b - a);

  // Filter and sort books
  const filteredAndSortedBooks = useMemo(() => {
    let filtered = mockBooks.filter(book => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.genre.toLowerCase().includes(query) ||
          book.description.toLowerCase().includes(query) ||
          book.isbn.includes(query);
        if (!matchesSearch) return false;
      }

      // Genre filter
      if (selectedGenres.length > 0 && !selectedGenres.includes(book.genre)) {
        return false;
      }

      // Year range filter
      if (book.year < selectedYearRange[0] || book.year > selectedYearRange[1]) {
        return false;
      }

      // Available only filter
      if (availableOnly && !book.available) {
        return false;
      }

      // Author filter
      if (selectedAuthor && book.author !== selectedAuthor) {
        return false;
      }

      return true;
    });

    // Sort books
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'mostViewed':
          return b.viewCount - a.viewCount;
        case 'mostDownloaded':
          return b.downloadCount - a.downloadCount;
        case 'recentlyAdded':
          return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
        case 'titleAsc':
          return a.title.localeCompare(b.title);
        case 'titleDesc':
          return b.title.localeCompare(a.title);
        case 'yearAsc':
          return a.year - b.year;
        case 'yearDesc':
          return b.year - a.year;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, selectedGenres, selectedYearRange, availableOnly, selectedAuthor, sortBy]);

  const handleGenreToggle = (genre: string) => {
    setSelectedGenres(prev => 
      prev.includes(genre) 
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    );
  };

  const clearFilters = () => {
    setSelectedGenres([]);
    setSelectedYearRange([2000, 2024]);
    setAvailableOnly(false);
    setSelectedAuthor('');
    setSearchQuery('');
  };

  const activeFilterCount = selectedGenres.length + 
    (availableOnly ? 1 : 0) + 
    (selectedAuthor ? 1 : 0) + 
    (selectedYearRange[0] !== 2000 || selectedYearRange[1] !== 2024 ? 1 : 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Library Catalog</h1>
          <p className="text-gray-600">
            Explore our collection of {mockBooks.length} books and resources
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search Bar */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search books, authors, ISBN..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Sort and View Controls */}
            <div className="flex items-center gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mostViewed">
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      Most Viewed
                    </div>
                  </SelectItem>
                  <SelectItem value="mostDownloaded">
                    <div className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Most Downloaded
                    </div>
                  </SelectItem>
                  <SelectItem value="recentlyAdded">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Recently Added
                    </div>
                  </SelectItem>
                  <SelectItem value="titleAsc">Title (A-Z)</SelectItem>
                  <SelectItem value="titleDesc">Title (Z-A)</SelectItem>
                  <SelectItem value="yearAsc">Year (Oldest)</SelectItem>
                  <SelectItem value="yearDesc">Year (Newest)</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="relative"
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </Button>

              <div className="flex border rounded-md">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Filters Panel */}
          <Collapsible open={showFilters} onOpenChange={setShowFilters}>
            <CollapsibleContent className="mt-6 pt-6 border-t">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Genre Filter */}
                <div>
                  <h3 className="font-semibold mb-3">Genre</h3>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {genres.map(genre => (
                      <div key={genre} className="flex items-center space-x-2">
                        <Checkbox
                          id={genre}
                          checked={selectedGenres.includes(genre)}
                          onCheckedChange={() => handleGenreToggle(genre)}
                        />
                        <Label htmlFor={genre} className="text-sm">
                          {genre} ({mockBooks.filter(b => b.genre === genre).length})
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Author Filter */}
                <div>
                  <h3 className="font-semibold mb-3">Author</h3>
                  <Select value={selectedAuthor} onValueChange={setSelectedAuthor}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select author" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Authors</SelectItem>
                      {authors.map(author => (
                        <SelectItem key={author} value={author}>
                          {author}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Year Range Filter */}
                <div>
                  <h3 className="font-semibold mb-3">Publication Year</h3>
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        placeholder="From"
                        value={selectedYearRange[0]}
                        onChange={(e) => setSelectedYearRange([parseInt(e.target.value) || 2000, selectedYearRange[1]])}
                        min="1900"
                        max="2024"
                      />
                      <Input
                        type="number"
                        placeholder="To"
                        value={selectedYearRange[1]}
                        onChange={(e) => setSelectedYearRange([selectedYearRange[0], parseInt(e.target.value) || 2024])}
                        min="1900"
                        max="2024"
                      />
                    </div>
                  </div>
                </div>

                {/* Availability Filter */}
                <div>
                  <h3 className="font-semibold mb-3">Availability</h3>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="available"
                      checked={availableOnly}
                      onCheckedChange={(checked) => setAvailableOnly(checked as boolean)}
                    />
                    <Label htmlFor="available" className="text-sm">
                      Available only
                    </Label>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center mt-6 pt-4 border-t">
                <p className="text-sm text-gray-600">
                  {filteredAndSortedBooks.length} books found
                </p>
                <Button variant="outline" onClick={clearFilters}>
                  Clear all filters
                </Button>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>

        {/* Results */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              {searchQuery ? `Search results for "${searchQuery}"` : 'All Books'}
            </h2>
            <p className="text-gray-600">
              {filteredAndSortedBooks.length} of {mockBooks.length} books
            </p>
          </div>
        </div>

        {/* Books Grid/List */}
        {filteredAndSortedBooks.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No books found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search criteria or filters
              </p>
              <Button onClick={clearFilters}>Clear all filters</Button>
            </CardContent>
          </Card>
        ) : (
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}>
            {filteredAndSortedBooks.map(book => (
              <BookCard
                key={book.id}
                book={book}
                onViewDetails={onViewBook}
                compact={viewMode === 'list'}
                showStats={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}