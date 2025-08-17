import { Card, CardContent, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Eye, Download, Heart, Calendar } from "lucide-react";
import { Book } from "../data/mockData";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface BookCardProps {
  book: Book;
  onViewDetails: (bookId: string) => void;
  showStats?: boolean;
  compact?: boolean;
}

export function BookCard({ book, onViewDetails, showStats = true, compact = false }: BookCardProps) {
  return (
    <Card className={`group hover:shadow-lg transition-all duration-200 cursor-pointer ${compact ? 'h-auto' : 'h-full'}`}>
      <div onClick={() => onViewDetails(book.id)} className="flex flex-col h-full">
        <div className={`relative overflow-hidden ${compact ? 'h-32' : 'h-48'}`}>
          <ImageWithFallback
            src={book.coverUrl}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
          <div className="absolute top-2 right-2">
            <Badge variant={book.available ? "default" : "secondary"}>
              {book.available ? "Available" : "Borrowed"}
            </Badge>
          </div>
        </div>

        <CardContent className={`flex-1 ${compact ? 'p-3' : 'p-4'}`}>
          <h3 className={`font-semibold text-gray-900 mb-2 line-clamp-2 ${compact ? 'text-sm' : 'text-base'}`}>
            {book.title}
          </h3>
          <p className={`text-gray-600 mb-2 ${compact ? 'text-xs' : 'text-sm'}`}>
            by {book.author}
          </p>
          <div className="flex items-center justify-between mb-2">
            <Badge variant="outline" className={compact ? 'text-xs' : 'text-sm'}>
              {book.genre}
            </Badge>
            <span className={`text-gray-500 ${compact ? 'text-xs' : 'text-sm'}`}>
              {book.year}
            </span>
          </div>
          
          {!compact && (
            <p className="text-gray-600 text-sm line-clamp-2 mb-3">
              {book.description}
            </p>
          )}

          {showStats && (
            <div className={`flex items-center space-x-4 text-gray-500 ${compact ? 'text-xs' : 'text-sm'}`}>
              <div className="flex items-center space-x-1">
                <Eye className="h-3 w-3" />
                <span>{book.viewCount.toLocaleString()}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Download className="h-3 w-3" />
                <span>{book.downloadCount.toLocaleString()}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>{new Date(book.dateAdded).toLocaleDateString()}</span>
              </div>
            </div>
          )}
        </CardContent>

        {!compact && (
          <CardFooter className="p-4 pt-0">
            <Button 
              className="w-full" 
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails(book.id);
              }}
            >
              View Details
            </Button>
          </CardFooter>
        )}
      </div>
    </Card>
  );
}