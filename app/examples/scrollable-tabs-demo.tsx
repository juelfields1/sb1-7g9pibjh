"use client";

import { Home, Settings, MessageSquare, PieChart, User } from "lucide-react";
import { ScrollableTabs, TabsContent } from "@/components/ui/scrollable-tabs";

export function ScrollableTabsDemo() {
  const tabItems = [
    {
      id: "home",
      label: "Dashboard",
      mobileLabel: "Home",
      icon: Home,
      iconClassName: "text-blue-500"
    },
    {
      id: "analytics",
      label: "Analytics",
      mobileLabel: "Stats",
      icon: PieChart,
      iconClassName: "text-green-500"
    },
    {
      id: "messages",
      label: "Messages",
      mobileLabel: "Chat",
      icon: MessageSquare,
      iconClassName: "text-purple-500"
    },
    {
      id: "profile",
      label: "Profile",
      mobileLabel: "User",
      icon: User,
      iconClassName: "text-orange-500"
    },
    {
      id: "settings",
      label: "Settings",
      mobileLabel: "Config",
      icon: Settings,
      iconClassName: "text-teal-500"
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center">Scrollable Tabs Demo</h1>
      
      <ScrollableTabs 
        defaultValue="home" 
        tabItems={tabItems}
      >
        <TabsContent value="home" className="mt-6 p-6 bg-black/20 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Dashboard</h2>
          <p>This is the dashboard tab content. The tab component supports horizontal scrolling and gestures.</p>
        </TabsContent>
        
        <TabsContent value="analytics" className="mt-6 p-6 bg-black/20 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Analytics</h2>
          <p>View your analytics data and statistics here. Try swiping the tabs to navigate between sections.</p>
        </TabsContent>
        
        <TabsContent value="messages" className="mt-6 p-6 bg-black/20 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Messages</h2>
          <p>Check your messages and conversations. The component adapts to mobile screens with condensed labels.</p>
        </TabsContent>
        
        <TabsContent value="profile" className="mt-6 p-6 bg-black/20 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Profile</h2>
          <p>Manage your profile information. The active tab has a glowing indicator with animations.</p>
        </TabsContent>
        
        <TabsContent value="settings" className="mt-6 p-6 bg-black/20 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Settings</h2>
          <p>Configure your account settings. This tabs component extends shadcn/ui's base tabs with additional features.</p>
        </TabsContent>
      </ScrollableTabs>
    </div>
  );
}