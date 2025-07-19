import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { GradientHeader } from "@/components/gradient-header";
import { BottomNav } from "@/components/bottom-nav";
import { User, Wand2, Bookmark, StickyNote, Clock, Eye } from "lucide-react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addVideoSchema, type AddVideoData } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

// Mock data for the dashboard
const mockStats = {
  videosProcessed: 24,
  notesGenerated: 156,
  hoursWatched: 42,
};

const mockRecentNotes = [
  {
    id: 1,
    title: "Quantum Physics Explained",
    description: "Key concepts: Wave-particle duality, quantum entanglement...",
    thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
    readTime: "12 min read",
    timeAgo: "2 hours ago",
  },
  {
    id: 2,
    title: "How Your Brain Actually Works",
    description: "Neurons, synapses, and neural plasticity explained...",
    thumbnail: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
    readTime: "8 min read",
    timeAgo: "1 day ago",
  },
];

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const form = useForm<AddVideoData>({
    resolver: zodResolver(addVideoSchema),
    defaultValues: {
      youtubeUrl: "",
    },
  });

  const onSubmit = async (data: AddVideoData) => {
    setIsProcessing(true);
    setLocation("/processing");
  };

  return (
    <div className="app-container">
      <div className="min-h-screen pb-20">
        <GradientHeader
          title="Welcome back, Alex!"
          subtitle="Ready to learn something new?"
        >
          <div className="flex items-center justify-between mt-6">
            <div className="flex-1">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">{mockStats.videosProcessed}</div>
                  <div className="text-xs text-blue-100">Videos</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{mockStats.notesGenerated}</div>
                  <div className="text-xs text-blue-100">Notes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{mockStats.hoursWatched}</div>
                  <div className="text-xs text-blue-100">Hours</div>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/profile")}
              className="w-10 h-10 bg-white/20 rounded-full p-2 text-white hover:bg-white/30"
            >
              <User className="h-5 w-5" />
            </Button>
          </div>
        </GradientHeader>
        
        <div className="p-6 space-y-6 animate-fade-in-up">
          {/* Add Video Section */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4">Add New Video</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="youtubeUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>YouTube URL</FormLabel>
                        <FormControl>
                          <Input
                            type="url"
                            placeholder="https://youtube.com/watch?v=..."
                            className="touch-feedback p-4 rounded-xl"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-primary text-primary-foreground p-4 rounded-xl font-semibold hover:bg-primary/90 touch-feedback"
                  >
                    <Wand2 className="h-4 w-4 mr-2" />
                    {isProcessing ? "Processing..." : "Generate Notes"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
          
          {/* Recent Notes */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Recent Notes</h2>
              <Button
                variant="link"
                onClick={() => setLocation("/notes")}
                className="text-primary text-sm font-medium p-0 h-auto"
              >
                View All
              </Button>
            </div>
            
            <div className="space-y-4">
              {mockRecentNotes.map((note) => (
                <Card key={note.id} className="border-0 shadow-sm hover:shadow-md transition-shadow touch-feedback">
                  <CardContent className="p-4">
                    <img
                      src={note.thumbnail}
                      alt={note.title}
                      className="w-full h-32 object-cover rounded-lg mb-3"
                    />
                    <h3 className="font-semibold text-sm mb-1">{note.title}</h3>
                    <p className="text-xs text-muted-foreground mb-2">{note.description}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{note.readTime}</span>
                      </div>
                      <span>{note.timeAgo}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-4">
            <Card 
              className="border-0 shadow-sm hover:shadow-md transition-shadow touch-feedback cursor-pointer"
              onClick={() => setLocation("/saved")}
            >
              <CardContent className="p-4 text-center">
                <Bookmark className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-sm font-medium">Saved Videos</div>
                <div className="text-xs text-muted-foreground">12 videos</div>
              </CardContent>
            </Card>
            
            <Card 
              className="border-0 shadow-sm hover:shadow-md transition-shadow touch-feedback cursor-pointer"
              onClick={() => setLocation("/notes")}
            >
              <CardContent className="p-4 text-center">
                <StickyNote className="h-8 w-8 text-secondary mx-auto mb-2" />
                <div className="text-sm font-medium">All Notes</div>
                <div className="text-xs text-muted-foreground">156 notes</div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <BottomNav />
      </div>
    </div>
  );
}
