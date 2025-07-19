import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GradientHeader } from "@/components/gradient-header";
import { BottomNav } from "@/components/bottom-nav";
import { Eye } from "lucide-react";
import { useLocation } from "wouter";

const mockSavedVideos = [
  {
    id: 1,
    title: "DNA Replication Explained",
    description: "Understanding how genetic information is copied",
    channel: "Crash Course Biology",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=80",
  },
  {
    id: 2,
    title: "Planets Beyond Our Solar System",
    description: "Exoplanets and the search for alien life",
    channel: "NASA Science",
    thumbnail: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=80",
  },
  {
    id: 3,
    title: "How Memory Actually Works",
    description: "The neuroscience behind learning and memory",
    channel: "TED-Ed",
    thumbnail: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=80",
  },
  {
    id: 4,
    title: "The Mathematics of Reality",
    description: "How math describes the fundamental laws of physics",
    channel: "3Blue1Brown",
    thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=80",
  },
];

export default function SavedVideos() {
  const [, setLocation] = useLocation();

  return (
    <div className="app-container">
      <div className="min-h-screen pb-20">
        <GradientHeader
          title="Saved Videos"
          subtitle="Your favorite Pop Science content"
        />
        
        <div className="p-6 pb-24 animate-fade-in-up">
          <div className="space-y-4">
            {mockSavedVideos.map((video) => (
              <Card key={video.id} className="border-0 shadow-sm hover:shadow-md transition-shadow touch-feedback">
                <CardContent className="p-4 flex">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-20 h-16 object-cover rounded-lg mr-4 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm mb-1 truncate">{video.title}</h3>
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{video.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{video.channel}</span>
                      <Button
                        variant="link"
                        size="sm"
                        onClick={() => setLocation("/note-detail")}
                        className="text-primary text-xs font-medium p-0 h-auto"
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        View Notes
                      </Button>
                    </div>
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
