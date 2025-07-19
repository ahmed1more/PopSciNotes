import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GradientHeader } from "@/components/gradient-header";
import { BottomNav } from "@/components/bottom-nav";
import { Search, Clock, Bookmark } from "lucide-react";

const mockNotes = [
  {
    id: 1,
    title: "Quantum Physics Explained",
    description: "Wave-particle duality, quantum entanglement, and superposition principles...",
    category: "Physics",
    readTime: "12 min read",
    timeAgo: "2 hours ago",
    bookmarked: false,
  },
  {
    id: 2,
    title: "How Your Brain Works",
    description: "Neural networks, synapses, and the fascinating world of neuroscience...",
    category: "Biology",
    readTime: "8 min read",
    timeAgo: "1 day ago",
    bookmarked: true,
  },
  {
    id: 3,
    title: "DNA Replication Process",
    description: "Step-by-step breakdown of how genetic information is copied...",
    category: "Biology",
    readTime: "15 min read",
    timeAgo: "3 days ago",
    bookmarked: false,
  },
];

const categories = ["All", "Physics", "Biology", "Chemistry"];

export default function AllNotes() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Physics":
        return "bg-blue-100 text-blue-800";
      case "Biology":
        return "bg-green-100 text-green-800";
      case "Chemistry":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="app-container">
      <div className="min-h-screen pb-20">
        <GradientHeader
          title="All Notes"
          subtitle="156 notes from your learning journey"
          variant="secondary"
        />
        
        <div className="p-6 pb-24 animate-fade-in-up">
          {/* Search and Filter */}
          <div className="mb-6">
            <div className="relative mb-4">
              <Input
                type="text"
                placeholder="Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-4 pl-12 rounded-xl touch-feedback"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
            
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
                    selectedCategory === category
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
          
          {/* Notes List */}
          <div className="space-y-4">
            {mockNotes.map((note) => (
              <Card key={note.id} className="border-0 shadow-sm hover:shadow-md transition-shadow touch-feedback">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold mb-1 truncate">{note.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                        {note.description}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`ml-2 p-2 ${
                        note.bookmarked
                          ? "text-primary"
                          : "text-muted-foreground hover:text-primary"
                      }`}
                    >
                      <Bookmark className={`h-4 w-4 ${note.bookmarked ? "fill-current" : ""}`} />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{note.readTime}</span>
                      </div>
                      <Badge variant="secondary" className={`text-xs ${getCategoryColor(note.category)}`}>
                        {note.category}
                      </Badge>
                    </div>
                    <span>{note.timeAgo}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        <BottomNav />
      </div>
    </div>
  );
}
