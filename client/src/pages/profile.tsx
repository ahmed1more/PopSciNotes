import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GradientHeader } from "@/components/gradient-header";
import { BottomNav } from "@/components/bottom-nav";
import { Settings, Download, HelpCircle, Star, LogOut, User, ChevronRight } from "lucide-react";
import { useLocation } from "wouter";

const mockUserData = {
  name: "Alex Johnson",
  email: "alex.johnson@email.com",
  totalNotes: 156,
  savedVideos: 24,
};

const menuItems = [
  { icon: Settings, label: "Settings", action: () => {} },
  { icon: Download, label: "Export Notes", action: () => {} },
  { icon: HelpCircle, label: "Help & Support", action: () => {} },
  { icon: Star, label: "Rate App", action: () => {} },
];

export default function Profile() {
  const [, setLocation] = useLocation();

  const handleSignOut = () => {
    setLocation("/");
  };

  return (
    <div className="app-container">
      <div className="min-h-screen pb-20">
        <GradientHeader
          title=""
          showBack
          onBack={() => setLocation("/dashboard")}
        >
          <div className="text-center mt-4">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="h-8 w-8" />
            </div>
            <h1 className="text-xl font-semibold mb-1">{mockUserData.name}</h1>
            <p className="text-blue-100 text-sm">{mockUserData.email}</p>
          </div>
        </GradientHeader>
        
        <div className="p-6 pb-24 animate-fade-in-up">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary">{mockUserData.totalNotes}</div>
                <div className="text-sm text-muted-foreground">Total Notes</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-secondary">{mockUserData.savedVideos}</div>
                <div className="text-sm text-muted-foreground">Saved Videos</div>
              </CardContent>
            </Card>
          </div>
          
          {/* Menu Items */}
          <div className="space-y-2">
            {menuItems.map(({ icon: Icon, label, action }, index) => (
              <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow touch-feedback">
                <CardContent className="p-0">
                  <Button
                    variant="ghost"
                    onClick={action}
                    className="w-full p-4 flex items-center justify-between hover:bg-muted/50 rounded-xl"
                  >
                    <div className="flex items-center">
                      <Icon className="h-5 w-5 text-muted-foreground mr-3" />
                      <span className="font-medium">{label}</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </CardContent>
              </Card>
            ))}
            
            {/* Sign Out */}
            <Card className="border-0 shadow-sm hover:shadow-md transition-shadow touch-feedback">
              <CardContent className="p-0">
                <Button
                  variant="ghost"
                  onClick={handleSignOut}
                  className="w-full p-4 flex items-center justify-between hover:bg-red-50 rounded-xl text-red-600 hover:text-red-700"
                >
                  <div className="flex items-center">
                    <LogOut className="h-5 w-5 mr-3" />
                    <span className="font-medium">Sign Out</span>
                  </div>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <BottomNav />
      </div>
    </div>
  );
}
