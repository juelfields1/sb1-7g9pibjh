"use client";

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const SidebarContext = React.createContext<{
  open?: boolean
  collapsible?: "icon" | "full"
  variant?: "default" | "float"
}>({})

export function useSidebar() {
  const [open, setOpen] = React.useState(false)
  const toggleSidebar = () => setOpen(!open)
  return { open, setOpen, toggleSidebar }
}

const sidebarVariants = cva(
  "fixed top-0 right-0 z-40 h-screen transition-transform bg-black/30 backdrop-blur-md border-l border-white/10",
  {
    variants: {
      variant: {
        default: "w-64",
        float: "w-64 md:w-72",
      },
      collapsible: {
        icon: "w-20",
        full: "w-64",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

interface SidebarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof sidebarVariants> {
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function Sidebar({
  children,
  className,
  variant,
  collapsible,
  open,
  onOpenChange,
  ...props
}: SidebarProps) {
  return (
    <SidebarContext.Provider value={{ open, collapsible, variant }}>
      <aside
        className={cn(
          sidebarVariants({ variant, className }),
          open && "translate-x-0",
          !open && "translate-x-full"
        )}
        {...props}
      >
        {children}
      </aside>
    </SidebarContext.Provider>
  )
}

export function SidebarContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col flex-1 p-4", className)} {...props}>
      {children}
    </div>
  )
}

export function SidebarGroup({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("space-y-4", className)} {...props}>
      {children}
    </div>
  )
}

export function SidebarGroupLabel({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("px-2 py-1.5 text-sm font-semibold", className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function SidebarGroupContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("space-y-1", className)} {...props}>
      {children}
    </div>
  )
}

export function SidebarMenu({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("space-y-1", className)} {...props}>
      {children}
    </div>
  )
}

export function SidebarMenuItem({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("px-2", className)} {...props}>
      {children}
    </div>
  )
}

export function SidebarMenuButton({
  className,
  children,
  asChild,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean
}) {
  const Comp = asChild ? "div" : "button"
  return (
    <Comp
      className={cn(
        "flex items-center w-full gap-2 px-4 py-2 text-sm font-medium transition-colors rounded-md hover:bg-white/10",
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  )
}

export function SidebarFooter({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col gap-4 p-4 border-t border-white/10", className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function SidebarInset({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { variant } = React.useContext(SidebarContext)
  return (
    <div
      className={cn(
        "absolute inset-y-0 right-0 transition-all",
        variant === "float" && "md:right-72",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function SidebarProvider({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-screen">
      {children}
    </div>
  )
}