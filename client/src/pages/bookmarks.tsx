import { useState } from "react";
import { Link } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { BookmarkCheck, Search, ChevronRight, Edit2, Trash2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface BookmarkedQuestion {
  id: number;
  questionId: number;
  userId: string;
  notes?: string;
  createdAt: string;
  question: {
    id: number;
    questionText: string;
    category: string;
    difficulty: string;
    topicId: string;
    topicName: string;
  };
}

export default function Bookmarks() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [editingBookmark, setEditingBookmark] = useState<BookmarkedQuestion | null>(null);
  const [editNotes, setEditNotes] = useState("");

  // Fetch bookmarked questions
  const { data: bookmarks = [], isLoading } = useQuery<BookmarkedQuestion[]>({
    queryKey: ["/api/bookmarks"],
  });

  // Remove bookmark mutation
  const removeBookmarkMutation = useMutation({
    mutationFn: async (questionId: number) => {
      const response = await apiRequest("POST", `/api/bookmarks/${questionId}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookmarks"] });
      toast({
        title: "Bookmark removed",
        description: "Question removed from your bookmarks",
      });
    },
  });

  // Update notes mutation
  const updateNotesMutation = useMutation({
    mutationFn: async ({ questionId, notes }: { questionId: number; notes: string }) => {
      const response = await apiRequest("POST", `/api/bookmarks/${questionId}`, { notes });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookmarks"] });
      setEditingBookmark(null);
      setEditNotes("");
      toast({
        title: "Notes updated",
        description: "Your notes have been saved",
      });
    },
  });

  // Filter bookmarks based on search and category
  const filteredBookmarks = bookmarks.filter((bookmark) => {
    const matchesSearch = bookmark.question.questionText
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || bookmark.question.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Get unique categories
  const categories = ["all", ...Array.from(new Set(bookmarks.map((b) => b.question.category)))];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-brand-gray flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your bookmarks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-gray py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-brand-navy mb-2">Bookmarked Questions</h1>
          <p className="text-gray-600">Questions you've saved for later review</p>
        </div>

        {/* Filters */}
        <Card className="mb-6 shadow-lg border-gray-200">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search bookmarked questions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              <div className="flex gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className={
                      selectedCategory === category
                        ? "bg-brand-blue hover:bg-brand-blue-alt text-white"
                        : ""
                    }
                  >
                    {category === "all" ? "All Categories" : category}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bookmarked Questions */}
        {filteredBookmarks.length === 0 ? (
          <Card className="shadow-lg border-gray-200">
            <CardContent className="p-12 text-center">
              <BookmarkCheck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-brand-navy mb-2">
                No bookmarks found
              </h3>
              <p className="text-gray-600 mb-6">
                {searchTerm
                  ? "Try adjusting your search terms"
                  : "Start practicing and bookmark questions you want to review later"}
              </p>
              <Link href="/practice-topics">
                <Button className="bg-brand-blue hover:bg-brand-blue-alt text-white">
                  Browse Practice Questions
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {filteredBookmarks.map((bookmark) => (
              <Card
                key={bookmark.id}
                className="shadow-lg border-gray-200 hover:shadow-xl transition-shadow"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-brand-teal text-white">
                          {bookmark.question.category}
                        </Badge>
                        <Badge
                          variant={
                            bookmark.question.difficulty === "easy"
                              ? "secondary"
                              : bookmark.question.difficulty === "medium"
                              ? "default"
                              : "destructive"
                          }
                        >
                          {bookmark.question.difficulty}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg text-brand-navy">
                        {bookmark.question.questionText}
                      </CardTitle>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setEditingBookmark(bookmark);
                          setEditNotes(bookmark.notes || "");
                        }}
                        className="text-gray-600 hover:text-brand-blue"
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeBookmarkMutation.mutate(bookmark.questionId)}
                        className="text-gray-600 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {bookmark.notes && (
                    <div className="bg-gray-50 p-3 rounded-lg mb-4">
                      <p className="text-sm text-gray-700 font-medium mb-1">Your Notes:</p>
                      <p className="text-sm text-gray-600">{bookmark.notes}</p>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500">
                      From: {bookmark.question.topicName}
                    </p>
                    <Link href={`/practice/${bookmark.question.topicId}`}>
                      <Button variant="outline" size="sm">
                        Practice Topic
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Edit Notes Dialog */}
        <Dialog open={!!editingBookmark} onOpenChange={() => setEditingBookmark(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Edit Notes</DialogTitle>
              <DialogDescription>
                Add or edit your personal notes for this question to help with your studies.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Textarea
                placeholder="Add your notes about this question..."
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                rows={4}
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditingBookmark(null)}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  if (editingBookmark) {
                    updateNotesMutation.mutate({
                      questionId: editingBookmark.questionId,
                      notes: editNotes,
                    });
                  }
                }}
                className="bg-brand-blue hover:bg-brand-blue-alt text-white"
              >
                Save Notes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}