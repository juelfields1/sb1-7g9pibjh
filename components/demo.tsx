"use client"

import { AppSidebar } from "@/components/ui/app-sidebar"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/blocks/sidebar"

export function Demo() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-4">Main Content</h1>
          <p className="text-gray-400">This is the main content area that adjusts based on the sidebar state.</p>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}