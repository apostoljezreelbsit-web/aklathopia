import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Alert, AlertDescription } from "../ui/alert";
import { 
  ArrowLeft, 
  Download, 
  Eye, 
  Heart, 
  Share2, 
  Calendar,
  User,
  BookOpen,
  Hash,
  Shield,
  Check,
  X
} from "lucide-react";
import { mockBooks, Book } from "../../data/mockData";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface BookDetailsPageProps {
  bookId: string;
  onNavigate: (page: string) => void;
  isLoggedIn: boolean;
}

export function BookDetailsPage({ bookId, onNavigate, isLoggedIn }: BookDetailsPageProps) {
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [captchaQuestion, setCaptchaQuestion] = useState("");
  const [captchaCorrectAnswer, setCaptchaCorrectAnswer] = useState(0);
  const [downloadError, setDownloadError] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const book = mockBooks.find(b => b.id === bookId);

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="text-center p-8">
          <CardContent>
            <h2 className="text-xl font-semibold mb-4">Book Not Found</h2>
            <p className="text-gray-600 mb-4">The book you're looking for doesn't exist.</p>
            <Button onClick={() => onNavigate('catalog')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Catalog
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    const answer = num1 + num2;
    setCaptchaQuestion(`${num1} + ${num2} = ?`);
    setCaptchaCorrectAnswer(answer);
    return answer;
  };

  const handleDownload = () => {
    if (!isLoggedIn) {
      onNavigate('login');
      return;
    }
    
    generateCaptcha();
    setShowDownloadModal(true);
    setDownloadError("");
    setCaptchaAnswer("");
  };

  const handleDownloadConfirm = async () => {
    if (parseInt(captchaAnswer) !== captchaCorrectAnswer) {
      setDownloadError("CAPTCHA verification failed. Please try again.");
      generateCaptcha();
      setCaptchaAnswer("");
      return;
    }

    setIsDownloading(true);
    setDownloadError("");

    // Simulate download process
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, this would initiate the actual download
      const link = document.createElement('a');
      link.href = '#'; // Would be the actual file URL
      link.download = `${book.title}.pdf`;
      link.click();

      setShowDownloadModal(false);
      
      // Show success message or update download count
      alert('Download started successfully!');
    } catch (error) {
      setDownloadError("Download failed. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePreview = () => {
    setShowPreviewModal(true);
  };

  const handleSave = () => {
    if (!isLoggedIn) {
      onNavigate('login');
      return;
    }
    setIsSaved(!isSaved);
  };

  const relatedBooks = mockBooks
    .filter(b => b.id !== book.id && (b.genre === book.genre || b.author === book.author))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-6">
          <Button variant="ghost" onClick={() => onNavigate('catalog')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Catalog
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Book Cover and Actions */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardContent className="p-6">
                <div className="aspect-[3/4] mb-6">
                  <ImageWithFallback
                    src={book.coverUrl}
                    alt={book.title}
                    className="w-full h-full object-cover rounded-lg shadow-lg"
                  />
                </div>

                <div className="space-y-4">
                  {/* Availability Status */}
                  <div className="flex items-center justify-center">
                    <Badge 
                      variant={book.available ? "default" : "secondary"}
                      className="text-sm py-2 px-4"
                    >
                      {book.available ? (
                        <>
                          <Check className="h-4 w-4 mr-2" />
                          Available for Download
                        </>
                      ) : (
                        <>
                          <X className="h-4 w-4 mr-2" />
                          Currently Unavailable
                        </>
                      )}
                    </Badge>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <Button 
                      className="w-full" 
                      onClick={handleDownload}
                      disabled={!book.available}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download Book
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={handlePreview}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Preview
                    </Button>

                    <div className="grid grid-cols-2 gap-2">
                      <Button 
                        variant="outline" 
                        onClick={handleSave}
                        className={isSaved ? "bg-red-50 border-red-200 text-red-700" : ""}
                      >
                        <Heart className={`h-4 w-4 mr-2 ${isSaved ? "fill-current" : ""}`} />
                        {isSaved ? "Saved" : "Save"}
                      </Button>
                      
                      <Button variant="outline">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{book.viewCount.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Views</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{book.downloadCount.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Downloads</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Book Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title and Basic Info */}
            <Card>
              <CardContent className="p-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{book.title}</h1>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <User className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm text-gray-600">Author</p>
                        <p className="font-semibold">{book.author}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm text-gray-600">Publication Year</p>
                        <p className="font-semibold">{book.year}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center">
                      <BookOpen className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm text-gray-600">Genre</p>
                        <Badge variant="secondary">{book.genre}</Badge>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <Hash className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm text-gray-600">ISBN</p>
                        <p className="font-mono text-sm">{book.isbn}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator className="my-6" />

                <div>
                  <h2 className="text-xl font-semibold mb-3">Description</h2>
                  <p className="text-gray-700 leading-relaxed">{book.description}</p>
                </div>
              </CardContent>
            </Card>

            {/* Related Books */}
            {relatedBooks.length > 0 && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Related Books</h2>
                  <div className="grid md:grid-cols-3 gap-4">
                    {relatedBooks.map(relatedBook => (
                      <div
                        key={relatedBook.id}
                        className="flex flex-col space-y-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                        onClick={() => onNavigate(`book-${relatedBook.id}`)}
                      >
                        <img
                          src={relatedBook.coverUrl}
                          alt={relatedBook.title}
                          className="w-full h-32 object-cover rounded"
                        />
                        <h3 className="font-semibold text-sm line-clamp-2">{relatedBook.title}</h3>
                        <p className="text-xs text-gray-600">{relatedBook.author}</p>
                        <Badge variant="outline" className="text-xs">{relatedBook.genre}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Download Modal with CAPTCHA */}
        <Dialog open={showDownloadModal} onOpenChange={setShowDownloadModal}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Secure Download
              </DialogTitle>
              <DialogDescription>
                Please complete the CAPTCHA verification to download "{book.title}"
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="bg-gray-100 border rounded-lg p-4 text-center">
                <p className="text-lg font-mono font-semibold">{captchaQuestion}</p>
                <p className="text-sm text-gray-600 mt-2">Solve this simple math problem</p>
              </div>

              <div>
                <Label htmlFor="captcha">Your Answer</Label>
                <Input
                  id="captcha"
                  type="number"
                  placeholder="Enter the answer"
                  value={captchaAnswer}
                  onChange={(e) => setCaptchaAnswer(e.target.value)}
                  className="text-center text-lg"
                />
              </div>

              {downloadError && (
                <Alert variant="destructive">
                  <AlertDescription>{downloadError}</AlertDescription>
                </Alert>
              )}

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowDownloadModal(false)}
                  disabled={isDownloading}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1"
                  onClick={handleDownloadConfirm}
                  disabled={isDownloading || !captchaAnswer}
                >
                  {isDownloading ? "Downloading..." : "Download"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Preview Modal */}
        <Dialog open={showPreviewModal} onOpenChange={setShowPreviewModal}>
          <DialogContent className="sm:max-w-4xl h-[80vh]">
            <DialogHeader>
              <DialogTitle>Preview: {book.title}</DialogTitle>
              <DialogDescription>
                Sample pages from the book
              </DialogDescription>
            </DialogHeader>
            
            <div className="flex-1 bg-gray-100 rounded-lg p-8 overflow-auto">
              <div className="bg-white p-8 shadow-lg mx-auto max-w-2xl">
                <h1 className="text-2xl font-bold mb-4">{book.title}</h1>
                <p className="text-gray-600 mb-6">by {book.author}</p>
                
                <div className="space-y-4 text-gray-800">
                  <p>This is a preview of the book content. In a real implementation, this would show actual pages or excerpts from the book.</p>
                  <p>{book.description}</p>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                  <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                </div>
                
                <div className="mt-8 p-4 bg-blue-50 rounded-lg text-center">
                  <p className="text-blue-800 font-medium">This is a limited preview</p>
                  <p className="text-blue-600 text-sm">Download the full book to read the complete content</p>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}